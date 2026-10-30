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

            {error.details && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left">
                <p className="text-xs font-mono text-slate-600 break-words">
                  {error.details}
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={onRetry}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 active:scale-98 transition-all cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retry</span>
              </button>
              {onDemoPreview && (
                <button
                  onClick={onDemoPreview}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 active:scale-98 transition-all cursor-pointer"
                >
                  <span>Preview Sample Results</span>
                </button>
              )}
              <button
                onClick={onCancel}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 active:scale-98 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            </div>
          </div>
        ) : (
          /* Honest Loading State */
          <div className="space-y-6 pt-2">
            <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-blue-100 animate-ping opacity-25" />
              <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-600">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Sending Details to AI Agent...
              </h3>
              <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                Forwarding your resume and job description to the background AI workflow.
              </p>
            </div>

            {/* Timer and Honest Indicator Notice */}
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 py-2 px-4 rounded-xl border border-slate-100">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>Elapsed Time: {elapsedSeconds}s</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500">Live AI Workflow Execution</span>
            </div>

            {/* Stages overview list - Honest presentation */}
            <div className="text-left space-y-2.5 pt-2 border-t border-slate-100">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Pipeline Stages Executing in n8n:
              </p>
              <div className="space-y-2 text-xs">
                {stages.map((stage, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-slate-600">
                    <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div>
                      <span className="font-semibold text-slate-800">{stage.title}</span>
                      <span className="text-slate-400 text-[11px] block">{stage.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Encrypted transfer</span>
              </div>
              <button
                onClick={onCancel}
                className="text-slate-500 hover:text-slate-800 hover:underline cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
