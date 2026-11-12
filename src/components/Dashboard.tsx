import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Download,
  Printer,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  FileText,
  Briefcase,
  Sparkles,
  TrendingUp,
  KeyRound,
  ShieldAlert,
  ArrowRight,
  HelpCircle,
  Copy
} from 'lucide-react';
import { AnalysisResult } from '../types/analysis';
import { ScoreDashboard } from './ScoreDashboard';
import { SectionAnalysisView } from './SectionAnalysisView';
import { ResumeCorrectionsEditor } from './ResumeCorrectionsEditor';
import { ProjectImprovementsView } from './ProjectImprovementsView';
import { LearningRoadmapView } from './LearningRoadmapView';
import { generateAnalysisPDF } from '../utils/pdfGenerator';
import { saveReportToHistory } from '../services/historyStorage';

interface DashboardProps {
  data: AnalysisResult;
  onReset: () => void;
  onLoadSample?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ data, onReset, onLoadSample }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'editor' | 'roadmap'>('overview');
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    // Save report to history automatically
    if (data.scores || data.ats_score) {
      saveReportToHistory(data);
    }

    const score = data.scores?.ats_compatibility ?? data.ats_score;
    if (score && score >= 75) {
      confetti({
        particleCount: 50,
        spread: 55,
        origin: { y: 0.6 }
      });
    }
  }, [data]);

  const handleDownloadPDF = () => {
    generateAnalysisPDF(data);
  };

  const handlePrint = () => {
    window.print();
  };

  const copySummary = () => {
    if (data.improved_professional_summary) {
      navigator.clipboard.writeText(data.improved_professional_summary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    }
  };

  const hasScore = data.scores || data.ats_score !== null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 space-y-8 print-page">
      {/* SECTION 1: Top Candidate Overview & Actions */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              ✓ AI Evaluation Complete
            </span>
            {data.target_job_title && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-50 text-blue-700">
                Target: {data.target_job_title}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Evaluation for {data.candidate_name || 'Candidate'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Resume: <span className="font-semibold text-slate-700">{data.resume_filename || 'Resume.pdf'}</span> • Analyzed on {data.analysis_date || new Date().toLocaleDateString('en-US')}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto no-print">
          <button
            onClick={handleDownloadPDF}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 active:scale-98 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Report</span>
          </button>
          <button
            onClick={onReset}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 active:scale-98 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-slate-500" />
            <span>New Resume</span>
          </button>
          <button
            onClick={handlePrint}
            className="p-3 rounded-xl text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all cursor-pointer"
            title="Print Results"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 no-print">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 px-4 font-bold text-sm transition-all border-b-2 cursor-pointer ${
            activeTab === 'overview'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Overview & Scores
        </button>
        <button
          onClick={() => setActiveTab('editor')}
          className={`pb-3 px-4 font-bold text-sm transition-all border-b-2 cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'editor'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Resume Editor</span>
          {data.resume_corrections && data.resume_corrections.length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-blue-100 text-blue-800 text-[10px]">
              {data.resume_corrections.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('roadmap')}
          className={`pb-3 px-4 font-bold text-sm transition-all border-b-2 cursor-pointer ${
            activeTab === 'roadmap'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Learning Roadmap & Projects
        </button>
      </div>

      {/* TAB 1: OVERVIEW & SCORES */}
      {activeTab === 'overview' && (
        <div className="space-y-8 animate-in fade-in duration-150">
          {/* SECTION 2: Score Dashboard */}
          <ScoreDashboard
            scores={data.scores}
            atsScore={data.ats_score}
            matchPercentage={data.match_percentage}
          />

          {/* SECTION 3: Keyword Comparison (Matched, Missing, Partial) */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">