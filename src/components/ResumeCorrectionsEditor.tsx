import React, { useState } from 'react';
import { Check, X, Copy, Download, Sparkles, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { ResumeCorrectionItem } from '../types/analysis';

interface ResumeCorrectionsEditorProps {
  corrections: ResumeCorrectionItem[];
  improvedSummary?: string;
  candidateName?: string;
}

export const ResumeCorrectionsEditor: React.FC<ResumeCorrectionsEditorProps> = ({
  corrections: initialCorrections,
  improvedSummary = '',
  candidateName = 'Candidate'
}) => {
  const [corrections, setCorrections] = useState<ResumeCorrectionItem[]>(initialCorrections);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedFull, setCopiedFull] = useState(false);

  const handleAction = (id: string, status: 'accepted' | 'rejected') => {
    setCorrections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  };

  const handleReset = (id: string) => {
    setCorrections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'pending' } : c))
    );
  };

  const copyText = (text: string, isSummary = false) => {
    navigator.clipboard.writeText(text);
    if (isSummary) {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } else {
      setCopiedFull(true);
      setTimeout(() => setCopiedFull(false), 2000);
    }
  };

  // Build live improved resume text combining accepted modifications
  const buildLiveResumeText = () => {
    let output = `${candidateName.toUpperCase()} - IMPROVED RESUME\n\n`;

    if (improvedSummary) {
      output += `PROFESSIONAL SUMMARY\n${improvedSummary}\n\n`;
    }

    output += `IMPROVED BULLETS & HIGHLIGHTS\n`;
    corrections.forEach((c) => {
      const textToUse = c.status === 'accepted' ? c.suggested_revision : c.original_sentence;
      output += `• ${textToUse}\n`;
    });

    return output;
  };

  const downloadImprovedText = () => {
    const content = buildLiveResumeText();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${candidateName.replace(/\s+/g, '_')}_Improved_Resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const acceptedCount = corrections.filter((c) => c.status === 'accepted').length;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-8 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Interactive Editor
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1.5">
            Suggested Resume Corrections
          </h3>
          <p className="text-xs sm:text-sm text-slate-500">
            Review side-by-side revisions. Accept or reject each enhancement to update your resume in real time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
            ✓ {acceptedCount} of {corrections.length} Accepted
          </span>
          <button
            onClick={downloadImprovedText}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-xs cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Clean Text</span>
          </button>
        </div>
      </div>

      {/* Improved Professional Summary */}
      {improvedSummary && (
        <div className="bg-gradient-to-r from-blue-50/80 to-indigo-50/60 rounded-2xl p-5 border border-blue-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900">
                Polished Professional Summary
              </h4>
            </div>
            <button
              onClick={() => copyText(improvedSummary, true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-blue-700 bg-white hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>{copiedSummary ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
            {improvedSummary}
          </p>
        </div>
      )}

      {/* Side-by-Side Corrections List */}
      <div className="space-y-4">
        {corrections.map((item, idx) => {
          const isAccepted = item.status === 'accepted';
          const isRejected = item.status === 'rejected';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-2xl border transition-all ${
                isAccepted
                  ? 'border-emerald-300 bg-emerald-50/20 shadow-xs'
                  : isRejected
                  ? 'border-slate-200 bg-slate-50/40 opacity-60'
                  : 'border-slate-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Item #{idx + 1} • {item.section || 'Bullet Improvement'}
                </span>

                {/* Accept / Reject Controls */}
                <div className="flex items-center gap-2">
                  {item.status !== 'pending' ? (
                    <button
                      onClick={() => handleReset(item.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  ) : null}

                  <button
                    onClick={() => handleAction(item.id, 'accepted')}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isAccepted
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isAccepted ? 'Accepted' : 'Accept'}</span>
                  </button>

                  <button
                    onClick={() => handleAction(item.id, 'rejected')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      isRejected
                        ? 'bg-rose-100 text-rose-700 font-bold'
                        : 'text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>{isRejected ? 'Rejected' : 'Reject'}</span>
                  </button>
                </div>
              </div>

              {/* Side-by-Side Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Original */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Original Sentence
                  </span>
                  <p className="text-slate-700 leading-relaxed font-mono">
                    {item.original_sentence || 'N/A'}
                  </p>
                </div>

                {/* Suggested Revision */}
                <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                      Suggested Revision
                    </span>
                    <button
                      onClick={() => copyText(item.suggested_revision)}
                      className="text-blue-600 hover:underline text-[10px] font-semibold"
                    >
                      Copy Text
                    </button>
                  </div>
                  <p className="text-slate-900 leading-relaxed font-semibold">
                    {item.suggested_revision}
                  </p>
                </div>
              </div>

              {/* Reason & Expected Benefit */}
              <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-500">
                <div>
                  <strong className="text-slate-700">Reason: </strong>
                  <span>{item.reason}</span>
                </div>
                <div>
                  <strong className="text-slate-700">Expected Benefit: </strong>
                  <span>{item.expected_benefit}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
