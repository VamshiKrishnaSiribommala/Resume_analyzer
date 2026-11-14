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
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                Keyword Matching
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1.5">
                Keyword Comparison Analysis
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Evaluation of job keywords demonstrated in your resume versus missing competencies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Matched */}
              <div className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-emerald-200/60">
                  <span className="font-bold text-emerald-900 text-sm flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Matched Keywords
                  </span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    {data.matched_keywords?.length || 0}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {data.matched_keywords && data.matched_keywords.length > 0 ? (
                    data.matched_keywords.map((kw, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white text-emerald-800 border border-emerald-200 shadow-2xs"
                      >
                        {typeof kw === 'string' ? kw : kw.keyword}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">None specified.</span>
                  )}
                </div>
              </div>

              {/* Missing */}
              <div className="p-5 rounded-2xl bg-rose-50/40 border border-rose-200 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-rose-200/60">
                  <span className="font-bold text-rose-900 text-sm flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-rose-600" /> Missing Keywords
                  </span>
                  <span className="text-xs font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full">
                    {data.missing_keywords?.length || 0}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {data.missing_keywords && data.missing_keywords.length > 0 ? (
                    data.missing_keywords.map((kw, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white text-rose-800 border border-rose-200 shadow-2xs"
                      >
                        {typeof kw === 'string' ? kw : kw.keyword}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">None specified.</span>
                  )}
                </div>
              </div>

              {/* Partial */}
              <div className="p-5 rounded-2xl bg-amber-50/40 border border-amber-200 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-amber-200/60">
                  <span className="font-bold text-amber-900 text-sm flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-amber-600" /> Partial Matches
                  </span>
                  <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                    {data.partial_matches?.length || 0}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {data.partial_matches && data.partial_matches.length > 0 ? (
                    data.partial_matches.map((kw, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white text-amber-800 border border-amber-200 shadow-2xs"
                      >
                        {typeof kw === 'string' ? kw : kw.keyword}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">No partial matches.</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: Section-by-Section Analysis */}
          <SectionAnalysisView sections={data.section_analysis} />

          {/* SECTION 9: Top Improvements & Final Recommendation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top 5 Improvements */}
            {data.top_five_improvements && data.top_five_improvements.length > 0 && (
              <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <h4 className="font-bold text-slate-900 text-sm">Top Priority Improvements</h4>
                </div>
                <div className="space-y-2.5">
                  {data.top_five_improvements.map((imp, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="leading-relaxed">{imp}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Final AI Recommendation */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-3 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <h4 className="font-bold text-white text-sm">Strategic Recommendation</h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {data.final_recommendation || data.recommendation || 'Incorporate the suggested measurable metrics into your work experience bullet points to maximize ATS ranking.'}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Overall Assessment: {data.overall_assessment || 'Good Match'}</span>
                <button
                  onClick={() => setActiveTab('editor')}
                  className="text-blue-400 hover:text-blue-300 font-semibold cursor-pointer"
                >
                  Edit Resume →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE RESUME EDITOR (SECTION 5 & 6) */}
      {activeTab === 'editor' && (
        <div className="space-y-6 animate-in fade-in duration-150">
          <ResumeCorrectionsEditor
            corrections={data.resume_corrections || []}
            improvedSummary={data.improved_professional_summary}
            candidateName={data.candidate_name}
          />
        </div>
      )}

      {/* TAB 3: LEARNING ROADMAP & PROJECTS (SECTION 7 & 8) */}
      {activeTab === 'roadmap' && (
        <div className="space-y-8 animate-in fade-in duration-150">
          {/* SECTION 7: Project Improvements */}
          <ProjectImprovementsView projects={data.project_improvements} />

          {/* SECTION 8: Learning Roadmap */}
          <LearningRoadmapView roadmap={data.learning_roadmap} />
        </div>
      )}

      {/* Bottom CTA */}
      <div className="text-center pt-4 no-print flex items-center justify-center gap-3">
        <button
          onClick={handleDownloadPDF}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 active:scale-98 transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download Comprehensive PDF</span>
        </button>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 active:scale-98 transition-all cursor-pointer"
        >
          <RefreshCw className="w-4 h-4 text-slate-500" />
          <span>Analyze Another</span>
        </button>
      </div>
    </div>
  );
};
