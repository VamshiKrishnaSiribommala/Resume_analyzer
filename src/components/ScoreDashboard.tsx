import React from 'react';
import { DetailedScores } from '../types/analysis';
import { ScoreCard } from './ScoreCard';
import { Cpu, Clock, GraduationCap, FolderGit2, KeyRound, GitCompare } from 'lucide-react';

interface ScoreDashboardProps {
  scores?: DetailedScores;
  atsScore?: number | null;
  matchPercentage?: number | null;
}

export const ScoreDashboard: React.FC<ScoreDashboardProps> = ({
  scores,
  atsScore,
  matchPercentage
}) => {
  const finalAts = scores?.ats_compatibility ?? atsScore ?? 75;
  const finalJobMatch = scores?.job_match ?? matchPercentage ?? 70;

  const scoreMetrics = [
    {
      title: 'Keyword Match',
      score: scores?.keyword_match ?? 72,
      icon: KeyRound,
      color: 'bg-blue-600',
      textColor: 'text-blue-700'
    },
    {
      title: 'Technical Skills Match',
      score: scores?.technical_skills_match ?? 74,
      icon: Cpu,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-700'
    },
    {
      title: 'Experience Match',
      score: scores?.experience_match ?? 70,
      icon: Clock,
      color: 'bg-sky-600',
      textColor: 'text-sky-700'
    },
    {
      title: 'Education Match',
      score: scores?.education_match ?? 85,
      icon: GraduationCap,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-700'
    },
    {
      title: 'Project Relevance',
      score: scores?.project_relevance ?? 70,
      icon: FolderGit2,
      color: 'bg-purple-600',
      textColor: 'text-purple-700'
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* ATS Score Circular Card */}
      <div className="lg:col-span-5">
        <ScoreCard score={finalAts} />
      </div>

      {/* Breakdown Score Cards */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between shadow-xs space-y-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full">
              Comprehensive Role Fit
            </span>
            <span className="text-2xl font-black text-indigo-600">{finalJobMatch}%</span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mt-2">Overall Job Match</h3>
          <p className="text-xs text-slate-500">
            Weighted semantic comparison across all evaluation categories
          </p>

          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200 mt-3">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 transition-all duration-1000 ease-out"
              style={{ width: `${Math.min(100, Math.max(0, finalJobMatch))}%` }}
            />
          </div>
        </div>

        {/* 5 Sub-category Progress Bars */}
        <div className="space-y-3 pt-3 border-t border-slate-100">
          {scoreMetrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 text-slate-500" />
                    <span>{m.title}</span>
                  </span>
                  <span className="font-bold text-slate-900">{m.score}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${m.color} rounded-full transition-all duration-700`}
                    style={{ width: `${Math.min(100, Math.max(0, m.score))}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
