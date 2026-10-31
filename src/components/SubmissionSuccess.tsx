import React from 'react';
import { CheckCircle2, FileText, Briefcase, RefreshCw, Sparkles, User, Clock } from 'lucide-react';

interface SubmissionSuccessProps {
  candidateName: string;
  resumeFileName: string;
  onReset: () => void;
  onPreviewDashboard?: () => void;
}

export const SubmissionSuccess: React.FC<SubmissionSuccessProps> = ({
  candidateName,
  resumeFileName,
  onReset,
  onPreviewDashboard
}) => {
  return (
    <div className="max-w-xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-3 duration-200">
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/80 border border-slate-200 p-8 sm:p-10 text-center space-y-6">
        {/* Animated Success Icon */}
        <div className="w-20 h-20 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center shadow-xs">
          <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/60 px-3 py-1 rounded-full">
            Sent to Agent Successfully
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Details Submitted!
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Thank you, <strong className="text-slate-800">{candidateName}</strong>. Your resume and job description have been successfully forwarded to our AI agent.
          </p>
        </div>

        {/* Submission Details Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left space-y-3 text-xs text-slate-600">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200/70">
            <span className="font-semibold text-slate-500 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-blue-600" /> Candidate Name
            </span>
            <span className="font-bold text-slate-800">{candidateName}</span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-slate-200/70">
            <span className="font-semibold text-slate-500 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-emerald-600" /> Resume Document
            </span>
            <span className="font-semibold text-slate-800 truncate max-w-[200px]">{resumeFileName}</span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-slate-200/70">
            <span className="font-semibold text-slate-500 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-indigo-600" /> Job Description
            </span>
            <span className="font-semibold text-emerald-700">✓ Received & Extracted</span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="font-semibold text-slate-400 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Time Submitted
            </span>
            <span className="text-slate-500">
              {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>

        {/* Info Banner */}
        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-950 text-sm flex items-start gap-3 text-left">
          <Sparkles className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-blue-900">Forwarded to AI Agent</p>
            <p className="text-xs text-blue-700 leading-relaxed">
              All candidate details and documents have been sent to your agent workflow. Further tasks, parsing, and next actions will be executed automatically by your agent.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 space-y-3">
          <button
            onClick={onReset}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 active:scale-98 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Submit Another Candidate</span>
          </button>

          {onPreviewDashboard && (
            <button
              onClick={onPreviewDashboard}
              className="w-full inline-flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-blue-600 font-medium py-1.5 transition-colors cursor-pointer"
            >
              <span>Optional: View Detailed AI Evaluation Dashboard</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
