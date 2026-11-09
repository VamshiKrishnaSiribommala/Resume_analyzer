import React from 'react';
import { ProjectImprovementItem } from '../types/analysis';
import { FolderGit2, Sparkles, TrendingUp, PlusCircle } from 'lucide-react';

interface ProjectImprovementsViewProps {
  projects?: ProjectImprovementItem[];
}

export const ProjectImprovementsView: React.FC<ProjectImprovementsViewProps> = ({ projects = [] }) => {
  if (!projects || projects.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          Portfolio & Projects
        </span>
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1.5">
          Project Impact Improvements
        </h3>
        <p className="text-xs sm:text-sm text-slate-500">
          Strengthen your project contributions with measurable outcomes, keywords, and technical scope.
        </p>
      </div>

      <div className="space-y-4">
        {projects.map((proj, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3"
          >
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <FolderGit2 className="w-4 h-4 text-purple-600" />
              <h4 className="font-bold text-slate-900 text-sm">{proj.project_name}</h4>
            </div>

            {proj.current_description && (
              <div className="text-xs text-slate-500">
                <span className="font-semibold text-slate-400 block mb-0.5">Current Description:</span>
                <p className="italic bg-slate-50 p-2.5 rounded-lg border border-slate-100">{proj.current_description}</p>
              </div>
            )}