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
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-indigo-600" />
                <h4 className="font-bold text-slate-900 text-sm">{sec.section_name}</h4>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-400 font-medium">Quality Score:</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  sec.score >= 80
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : sec.score >= 60
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'bg-amber-50 text-amber-700 border border-amber-200'
                }`}>
                  {sec.score}/100
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-1">
                <span className="font-bold text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> What is Good
                </span>
                <p className="text-slate-700 leading-relaxed">{sec.what_is_good}</p>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-100 space-y-1">
                <span className="font-bold text-amber-800 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> What is Missing
                </span>
                <p className="text-slate-700 leading-relaxed">{sec.what_is_missing}</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 text-xs text-slate-700 space-y-1">
              <span className="font-bold text-blue-900 flex items-center gap-1">
                <Lightbulb className="w-3.5 h-3.5 text-blue-600" /> Actionable Improvement
              </span>
              <p className="text-slate-800 leading-relaxed">{sec.recommendation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
