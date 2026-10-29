import React, { useEffect, useState } from 'react';
import { Loader2, AlertCircle, RefreshCw, Clock, ArrowLeft, ShieldCheck } from 'lucide-react';
import { WebhookError } from '../services/webhookService';

interface LoadingScreenProps {
  error: WebhookError | null;
  onRetry: () => void;
  onCancel: () => void;
  onDemoPreview?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  error,
  onRetry,
  onCancel,
  onDemoPreview
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (error) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [error]);

  const stages = [
    { title: 'Uploading documents', note: 'Secure multipart transfer to n8n' },
    { title: 'Extracting resume information', note: 'Parsing sections, tenure, and skills' },
    { title: 'Analyzing job requirements', note: 'Semantic decomposition of role criteria' },
    { title: 'Comparing skills and experience', note: 'Synthesizing match vector and gaps' },
    { title: 'Generating recommendations', note: 'Formulating strategic improvements' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-8 sm:p-10 shadow-2xl border border-slate-200 text-center relative overflow-hidden">
        {/* Top Accent bar */}
        <div className={`absolute top-0 inset-x-0 h-2 ${error ? 'bg-rose-500' : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 animate-pulse'}`} />

        {error ? (
          /* Error State */
          <div className="space-y-6 pt-2">
            <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-600 mx-auto flex items-center justify-center">
              <AlertCircle className="w-8 h-8 stroke-[2.2]" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
                Analysis Request Failed
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900">
                {error.code === 'TIMEOUT'
                  ? 'Request Timed Out'
                  : error.code === 'MISSING_URL'
                  ? 'Configuration Needed'
                  : error.code === 'NETWORK_ERROR'
                  ? 'Connection Blocked'
                  : 'Workflow Error'}
              </h3>
              <p className="text-sm text-slate-600">
                {error.message}
              </p>
            </div>
