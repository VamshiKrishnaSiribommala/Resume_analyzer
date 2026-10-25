import {
  AnalysisResult,
  DetailedScores,
  KeywordDetail,
  SectionAnalysisItem,
  ResumeCorrectionItem,
  ProjectImprovementItem,
  LearningRoadmapItem
} from '../types/analysis';
import { extractTextFromFile } from '../utils/resumeTextExtractor';

const DEFAULT_TIMEOUT_MS = 120000; // 2 minutes for deep LLM reasoning in n8n

export interface WebhookError {
  code: 'MISSING_URL' | 'NETWORK_ERROR' | 'TIMEOUT' | 'SERVER_ERROR' | 'INVALID_RESPONSE';
  message: string;
  details?: string;
}

function normalizeStringArray(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val
      .map((item) => {
        if (typeof item === 'string') return item.trim();
        if (typeof item === 'object' && item !== null) {
          const values = Object.values(item);
          return values.length > 0 ? String(values[0]).trim() : '';
        }
        return String(item).trim();
      })
      .filter((s) => s.length > 0);
  }
  if (typeof val === 'string') {
    return val
      .split(/[,\n•-]/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  }
  return [];
}

function normalizeScore(val: unknown): number | null {
  if (val === null || val === undefined) return null;
  if (typeof val === 'number') {
    return Math.min(100, Math.max(0, Math.round(val)));
  }
  if (typeof val === 'string') {
    const cleaned = val.replace(/[^0-9.]/g, '');
    const num = parseFloat(cleaned);
    if (!isNaN(num)) {
      return Math.min(100, Math.max(0, Math.round(num)));
    }
  }
  return null;
}

function extractCorePayload(raw: unknown): Record<string, unknown> {
  if (!raw || typeof raw !== 'object') {
    return {};
  }

  if (Array.isArray(raw)) {
    if (raw.length === 0) return {};
    const first = raw[0];
    if (typeof first === 'object' && first !== null) {
      if ('json' in first && typeof first.json === 'object') {
        return extractCorePayload(first.json);
      }
      return extractCorePayload(first);
    }
    return {};
  }

  const obj = raw as Record<string, unknown>;

  const wrapperKeys = ['data', 'result', 'response', 'body', 'output', 'analysis'];
  for (const key of wrapperKeys) {
    if (key in obj && obj[key] !== null && typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
      return extractCorePayload(obj[key]);
    }
    if (key in obj && typeof obj[key] === 'string') {
      try {
        const parsed = JSON.parse(obj[key] as string);
        if (typeof parsed === 'object') {
          return extractCorePayload(parsed);
        }
      } catch {
        // Continue
      }
    }
  }

  for (const textField of ['text', 'message', 'content']) {
    if (textField in obj && typeof obj[textField] === 'string') {
      const textVal = (obj[textField] as string).trim();
      const match = textVal.match(/```(?:json)?\s*([\s\S]*?)\s*```/) || [null, textVal];
      const jsonCandidate = match[1] || textVal;
      try {
        const parsed = JSON.parse(jsonCandidate);
        if (typeof parsed === 'object') {