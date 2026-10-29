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
          return extractCorePayload(parsed);
        }
      } catch {
        // Continue
      }
    }
  }

  return obj;
}

export function parseAnalysisResponse(
  rawResponse: unknown,
  candidateName: string,
  resumeFileName: string,
  jdFileName: string
): AnalysisResult {
  const payload = extractCorePayload(rawResponse);

  // Scores object or root level scores
  const rawScores = (payload.scores as Record<string, unknown>) || {};
  const atsScore =
    normalizeScore(rawScores.ats_compatibility) ??
    normalizeScore(payload.ats_score) ??
    normalizeScore(payload.atsScore);

  const jobMatch =
    normalizeScore(rawScores.job_match) ??
    normalizeScore(payload.match_percentage) ??
    normalizeScore(payload.matchPercentage);

  const scores: DetailedScores = {
    ats_compatibility: atsScore ?? 75,
    job_match: jobMatch ?? 70,
    keyword_match: normalizeScore(rawScores.keyword_match) ?? 72,
    technical_skills_match: normalizeScore(rawScores.technical_skills_match) ?? 74,
    experience_match: normalizeScore(rawScores.experience_match) ?? 70,
    education_match: normalizeScore(rawScores.education_match) ?? 85,
    project_relevance: normalizeScore(rawScores.project_relevance) ?? 70
  };

  // Keywords
  const matchedKeywords = Array.isArray(payload.matched_keywords)
    ? payload.matched_keywords
    : normalizeStringArray(payload.matched_skills ?? payload.matchedSkills);

  const missingKeywords = Array.isArray(payload.missing_keywords)
    ? payload.missing_keywords
    : normalizeStringArray(payload.missing_skills ?? payload.missingSkills);

  const partialMatches = Array.isArray(payload.partial_matches)
    ? payload.partial_matches
    : [];

  // Section Analysis
  const sectionAnalysis: SectionAnalysisItem[] = Array.isArray(payload.section_analysis)
    ? payload.section_analysis.map((sec: any) => ({
        section_name: sec.section_name || 'Section',
        score: normalizeScore(sec.score) ?? 75,
        what_is_good: sec.what_is_good || 'Well structured.',
        what_is_missing: sec.what_is_missing || 'Can be expanded.',
        what_to_correct: sec.what_to_correct || 'Clarify accomplishments.',
        recommendation: sec.recommendation || 'Add measurable metrics.'
      }))
    : [];

  // Resume Corrections
  const resumeCorrections: ResumeCorrectionItem[] = Array.isArray(payload.resume_corrections)
    ? payload.resume_corrections.map((corr: any, idx: number) => ({
        id: corr.id || `corr_${idx}_${Date.now()}`,
        section: corr.section || 'Experience',
        original_sentence: corr.original_sentence || corr.original || '',
        suggested_revision: corr.suggested_revision || corr.revision || '',
        reason: corr.reason || 'Improves technical impact and clarity.',
        expected_benefit: corr.expected_benefit || 'Increases ATS readability.',
        status: 'pending'
      }))
    : [];

  // Project Improvements
  const projectImprovements: ProjectImprovementItem[] = Array.isArray(payload.project_improvements)
    ? payload.project_improvements.map((proj: any) => ({
        project_name: proj.project_name || 'Key Project',
        current_description: proj.current_description || '',
        recommended_description: proj.recommended_description || proj.recommendation || '',
        suggested_keywords: normalizeStringArray(proj.suggested_keywords),
        measurable_outcomes: proj.measurable_outcomes || '',
        additional_features: proj.additional_features || ''
      }))
    : [];

  // Learning Roadmap
  const learningRoadmap: LearningRoadmapItem[] = Array.isArray(payload.learning_roadmap)
    ? payload.learning_roadmap.map((item: any) => ({
        priority: (item.priority === 'High' || item.priority === 'Medium' || item.priority === 'Low')
          ? item.priority
          : 'High',
        skill: item.skill || 'Recommended Skill',
        practical_project: item.practical_project || '',
        learning_sequence: item.learning_sequence || '',
        thirty_day_goal: item.thirty_day_goal || '',
        is_job_required: item.is_job_required !== false
      }))
    : [];

  const topFive = normalizeStringArray(payload.top_five_improvements ?? payload.improvement_suggestions);

  const finalRec =
    typeof payload.final_recommendation === 'string'
      ? payload.final_recommendation
      : typeof payload.recommendation === 'string'
      ? payload.recommendation
      : typeof payload.recommendation === 'object' && payload.recommendation !== null
      ? ((payload.recommendation as Record<string, unknown>).explanation as string) ||
        ((payload.recommendation as Record<string, unknown>).status as string) ||
        undefined
      : undefined;

  return {
    success: payload.success !== false,
    candidate_name: (typeof payload.candidate_name === 'string' && payload.candidate_name) || candidateName,
    target_job_title: (typeof payload.target_job_title === 'string' && payload.target_job_title) || 'Target Role',
    overall_assessment: (typeof payload.overall_assessment === 'string' && payload.overall_assessment) || 'Comprehensive Match Analysis',
    scores,
    ats_score: atsScore,
    match_percentage: jobMatch,
    matched_keywords: matchedKeywords,
    missing_keywords: missingKeywords,
    partial_matches: partialMatches,
    matched_skills: normalizeStringArray(matchedKeywords),
    missing_skills: normalizeStringArray(missingKeywords),
    section_analysis: sectionAnalysis,
    resume_corrections: resumeCorrections,
    improved_professional_summary: typeof payload.improved_professional_summary === 'string'
      ? payload.improved_professional_summary
      : undefined,
    project_improvements: projectImprovements,
    learning_roadmap: learningRoadmap,
    top_five_improvements: topFive,
    final_summary: typeof payload.final_summary === 'string'
      ? payload.final_summary
      : finalRec,
    final_recommendation: finalRec,
    analysis_date: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
    resume_filename: resumeFileName,
    jd_filename: jdFileName,
    raw_response: rawResponse
  };
}

export async function submitResumeAnalysis(
  candidateName: string,
  resumeFile: File,
  jobDescriptionFile: File,
  signal?: AbortSignal
): Promise<AnalysisResult> {
  const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;

  if (!webhookUrl || webhookUrl.includes('YOUR_N8N_DOMAIN') || webhookUrl.trim() === '') {
    throw {
      code: 'MISSING_URL',
      message: 'n8n Webhook URL is not configured.',
      details: 'Please set VITE_N8N_WEBHOOK_URL in your .env configuration file.'
    } as WebhookError;
  }

  // Extract clean plain text from job description
  let jdText = '';
  try {
    jdText = await jobDescriptionFile.text();
  } catch {
    jdText = '';
  }

  // Extract clean human-readable plain text from resume (PDF, Word, or TXT)
  let resumeText = '';
  try {
    resumeText = await extractTextFromFile(resumeFile);
  } catch {
    resumeText = '';
  }

  // Construct multipart/form-data
  const formData = new FormData();
  formData.append('candidate_name', candidateName.trim());
  formData.append('resume', resumeFile);
  // Also append 'data' and 'file' aliases in case n8n nodes expect default property names
  formData.append('data', resumeFile);
  formData.append('file', resumeFile);
  formData.append('job_description', jobDescriptionFile);

  // Clean, human-readable text fields directly available in $json.body in n8n
  if (resumeText) {
    formData.append('resume_text', resumeText);
  }
  if (jdText) {
    formData.append('job_description_text', jdText);
    formData.append('job_description_content', jdText);
  }

  formData.append('resume_filename', resumeFile.name);
  formData.append('resume_filesize', resumeFile.size.toString());
  formData.append('job_description_filename', jobDescriptionFile.name);
  formData.append('submission_time', new Date().toISOString());

  const timeoutController = new AbortController();
  const timeoutId = setTimeout(() => {
    timeoutController.abort();
  }, DEFAULT_TIMEOUT_MS);

  if (signal) {
    signal.addEventListener('abort', () => timeoutController.abort());
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      body: formData,
      signal: timeoutController.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorDetails = '';
      try {
        const errorText = await response.text();
        errorDetails = errorText.slice(0, 300);
      } catch {
        // Ignore read error
      }

      if (errorDetails.includes('not registered for POST requests')) {
        throw {
          code: 'SERVER_ERROR',
          message: 'n8n Webhook HTTP Method Mismatch',
          details: 'Your n8n Webhook node is currently configured for GET requests. In your n8n workflow canvas, open the Webhook trigger node and change "HTTP Method" from GET to POST, then re-activate the workflow.'
        } as WebhookError;
      }

      if (errorDetails.includes('No Respond to Webhook node found')) {
        throw {
          code: 'SERVER_ERROR',
          message: 'Missing "Respond to Webhook" node in n8n',
          details: 'In your n8n Webhook node parameters, set "Respond" to "Using \'Respond to Webhook\' Node" and ensure the "Respond to Webhook" node is connected at the end of your workflow.'
        } as WebhookError;
      }

      if (errorDetails.includes('Error in workflow')) {
        throw {
          code: 'SERVER_ERROR',
          message: 'n8n Workflow Execution Error',
          details: 'The n8n workflow encountered an error while processing: 1) The "Extract from File1" node specifically expects a PDF file (uploading DOCX or non-PDF causes this node to error). 2) If the Webhook node has pinned test data, click "Unpin" in n8n so it processes incoming data. 3) Ensure your AI model credentials in "Message a model" are active.'
        } as WebhookError;
      }

      throw {
        code: 'SERVER_ERROR',
        message: `Analysis service returned status ${response.status}: ${response.statusText}`,
        details: errorDetails || 'The webhook server failed to process the request.'
      } as WebhookError;
    }

    let rawData: unknown = null;
    try {
      rawData = await response.json();
    } catch {
      // Plain text response
    }

    const parsed = parseAnalysisResponse(
      rawData,
      candidateName,
      resumeFile.name,
      jobDescriptionFile.name
    );

    const hasAnalysisData =
      parsed.ats_score !== null ||
      parsed.match_percentage !== null ||
      (parsed.matched_keywords && parsed.matched_keywords.length > 0) ||
      (parsed.resume_corrections && parsed.resume_corrections.length > 0) ||
      (parsed.section_analysis && parsed.section_analysis.length > 0);

    return {
      ...parsed,
      isAsync: !hasAnalysisData
    };
  } catch (err: unknown) {
    clearTimeout(timeoutId);

    if (err && typeof err === 'object' && 'code' in err) {
      throw err;
    }

    if (err instanceof DOMException && err.name === 'AbortError') {
      throw {
        code: 'TIMEOUT',
        message: 'The analysis request timed out.',
        details: 'The n8n workflow took longer than 120 seconds to respond. Please check your workflow execution or try again.'
      } as WebhookError;
    }

    const errorMsg = err instanceof Error ? err.message : String(err);
    throw {
      code: 'NETWORK_ERROR',
      message: 'Failed to connect to n8n webhook service.',
      details: errorMsg.includes('Failed to fetch')
        ? 'Could not connect. This is typically due to CORS restrictions or network connectivity. Please ensure your n8n webhook responds with CORS headers.'
        : errorMsg
    } as WebhookError;
  }
}
