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