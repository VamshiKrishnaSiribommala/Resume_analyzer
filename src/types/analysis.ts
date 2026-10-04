export interface DetailedScores {
  ats_compatibility: number;
  job_match: number;
  keyword_match?: number;
  technical_skills_match?: number;
  experience_match?: number;
  education_match?: number;
  project_relevance?: number;
}

export interface KeywordDetail {
  keyword: string;
  importance?: string;
  job_requirement?: string;
  recommendation?: string;
}

export interface SkillItem {
  skill: string;
  category?: string;
  candidate_has: boolean;
  required_by_jd: boolean;
  notes?: string;
}

export interface SectionAnalysisItem {
  section_name: string;
  score: number; // 0-100
  what_is_good: string;
  what_is_missing: string;
  what_to_correct: string;
  recommendation: string;
}

export interface ResumeCorrectionItem {
  id: string;
  section?: string;
  original_sentence: string;
  suggested_revision: string;