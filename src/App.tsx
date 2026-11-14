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