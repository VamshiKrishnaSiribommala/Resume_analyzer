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