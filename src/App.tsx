import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AnalysisForm } from './components/AnalysisForm';
import { LoadingScreen } from './components/LoadingScreen';
import { SubmissionSuccess } from './components/SubmissionSuccess';
import { Dashboard } from './components/Dashboard';
import { HistoryModal } from './components/HistoryModal';
import { AnalysisResult, HistoryReportItem } from './types/analysis';
import { submitResumeAnalysis, WebhookError } from './services/webhookService';
import {
  getSavedReports,
  deleteReportFromHistory,
  clearReportHistory
} from './services/historyStorage';

export const App: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [webhookError, setWebhookError] = useState<WebhookError | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [savedReports, setSavedReports] = useState<HistoryReportItem[]>([]);

  const [lastSubmission, setLastSubmission] = useState<{
    candidateName: string;
    resumeFile: File;
    jdFile: File;
  } | null>(null);

  const [abortController, setAbortController] = useState<AbortController | null>(null);

  useEffect(() => {
    setSavedReports(getSavedReports());
  }, [analysisResult, isSubmitted]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('view') === 'dashboard') {
      handleDemoPreview();
    }
  }, []);

  const handleFormSubmit = async (
    candidateName: string,
    resumeFile: File,
    jdFile: File
  ) => {
    setLastSubmission({ candidateName, resumeFile, jdFile });
    setWebhookError(null);
    setIsSubmitting(true);

    const controller = new AbortController();
    setAbortController(controller);

    try {
      const result = await submitResumeAnalysis(
        candidateName,
        resumeFile,
        jdFile,
        controller.signal
      );
      setIsSubmitting(false);

      // Always transition to the clean Submission confirmation screen
      setIsSubmitted(true);
      setShowDashboard(false);

      if (!result.isAsync) {
        setAnalysisResult(result);
      } else {
        setAnalysisResult(null);
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: unknown) {
      setIsSubmitting(false);
      setWebhookError(err as WebhookError);
    }
  };

  const handleRetry = () => {
    if (lastSubmission) {
      handleFormSubmit(
        lastSubmission.candidateName,
        lastSubmission.resumeFile,
        lastSubmission.jdFile
      );
    }
  };

  const handleCancelLoading = () => {
    if (abortController) {
      abortController.abort();
    }
    setIsSubmitting(false);
    setWebhookError(null);
  };

  const handleResetToForm = () => {
    setIsSubmitted(false);
    setShowDashboard(false);
    setAnalysisResult(null);
    setWebhookError(null);
    setLastSubmission(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectHistoryReport = (report: HistoryReportItem) => {
    setAnalysisResult(report.data);
    setShowDashboard(true);
    setIsSubmitted(false);
    setHistoryOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteHistory = (id: string) => {
    deleteReportFromHistory(id);
    setSavedReports(getSavedReports());
  };

  const handleClearHistory = () => {
    clearReportHistory();
    setSavedReports([]);
  };

  const handleDemoPreview = () => {
    const candidateName = lastSubmission?.candidateName || 'Vamshi Krishna Siribommala';
    const resumeName = lastSubmission?.resumeFile?.name || 'Vamshi_Krishna_Resume.pdf';
    const jdName = lastSubmission?.jdFile?.name || 'Job_Description.txt';

    setAnalysisResult({
      success: true,
      candidate_name: candidateName,
      target_job_title: 'Senior Full-Stack Software Engineer',
      overall_assessment: 'Strong Candidate Match with High Technical Alignment',
      scores: {
        ats_compatibility: 88,
        job_match: 84,
        keyword_match: 86,
        technical_skills_match: 89,
        experience_match: 82,
        education_match: 92,
        project_relevance: 85
      },
      ats_score: 88,
      match_percentage: 84,
      matched_keywords: [
        'React',
        'TypeScript',
        'Node.js',
        'PostgreSQL',
        'REST APIs',
        'Tailwind CSS',
        'Git',
        'Unit Testing'
      ],
      missing_keywords: [
        'Kubernetes Cluster Orchestration',
        'AWS CloudFormation / Terraform',
        'GraphQL Schema Federation'
      ],
      partial_matches: [
        'Docker (Local compose used; production container orchestration missing)',
        'CI/CD (GitHub Actions configured; enterprise Jenkins pipelines missing)'
      ],