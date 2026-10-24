import { AnalysisResult, HistoryReportItem } from '../types/analysis';

const STORAGE_KEY = 'careerfit_report_history_v1';

export function getSavedReports(): HistoryReportItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as HistoryReportItem[];
  } catch (err) {
    console.warn('Failed to load history from localStorage:', err);
    return [];
  }
}

export function saveReportToHistory(report: AnalysisResult): HistoryReportItem {
  const reports = getSavedReports();
  const id = report.id || `rep_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  
  const historyItem: HistoryReportItem = {
    id,
    candidate_name: report.candidate_name || 'Candidate',
    target_job_title: report.target_job_title || 'Software Role',
    date: report.analysis_date || new Date().toLocaleDateString('en-US'),
    ats_score: report.scores?.ats_compatibility ?? report.ats_score ?? 80,
    job_match: report.scores?.job_match ?? report.match_percentage ?? 75,
    resume_filename: report.resume_filename || 'Resume.pdf',
    data: {
      ...report,
      id
    }
  };

  // Add to top, limit to 25 items
  const updated = [historyItem, ...reports.filter(r => r.id !== id)].slice(0, 25);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('Failed to save report to localStorage:', err);
  }

  return historyItem;
}

export function deleteReportFromHistory(id: string): void {
  const reports = getSavedReports();
  const updated = reports.filter(r => r.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('Failed to delete report from localStorage:', err);
  }
}

export function clearReportHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn('Failed to clear history:', err);
  }
}
