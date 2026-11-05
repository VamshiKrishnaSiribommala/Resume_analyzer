import React from 'react';
import { SectionAnalysisItem } from '../types/analysis';
import { FileCheck2, CheckCircle2, AlertTriangle, HelpCircle, Lightbulb } from 'lucide-react';

interface SectionAnalysisViewProps {
  sections?: SectionAnalysisItem[];
}

export const SectionAnalysisView: React.FC<SectionAnalysisViewProps> = ({ sections = [] }) => {
  if (!sections || sections.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
          Section Breakdown
        </span>
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1.5">
          Section-by-Section Quality Evaluation
        </h3>
        <p className="text-xs sm:text-sm text-slate-500">
          Detailed inspection of individual resume sections against industry best practices.
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((sec, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl border border-slate-200 hover:border-slate-300 transition-colors bg-white space-y-3"
          >