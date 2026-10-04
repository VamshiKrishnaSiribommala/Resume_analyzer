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
  reason: string;
  expected_benefit: string;
  status?: 'pending' | 'accepted' | 'rejected';
}

export interface ProjectImprovementItem {
  project_name: string;
  current_description?: string;
  recommended_description: string;
  suggested_keywords: string[];
  measurable_outcomes?: string;
  additional_features?: string;
}

export interface LearningRoadmapItem {
  priority: 'High' | 'Medium' | 'Low';
  skill: string;
  practical_project?: string;
  learning_sequence?: string;
  thirty_day_goal?: string;
  is_job_required: boolean;
}

export interface AnalysisResult {
  success?: boolean;
  candidate_name?: string;
  target_job_title?: string;
  overall_assessment?: string | null;
  scores?: DetailedScores;
  
  // Legacy / Direct access scores for backwards compatibility
  ats_score?: number | null;
  match_percentage?: number | null;

  matched_keywords?: string[] | KeywordDetail[];
  missing_keywords?: string[] | KeywordDetail[];
  partial_matches?: string[] | KeywordDetail[];
  
  matched_skills?: string[];
  missing_skills?: string[];