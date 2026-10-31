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