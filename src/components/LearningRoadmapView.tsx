import React from 'react';
import { LearningRoadmapItem } from '../types/analysis';
import { Compass, Target, Calendar, Hammer, CheckCircle2 } from 'lucide-react';

interface LearningRoadmapViewProps {
  roadmap?: LearningRoadmapItem[];
}

export const LearningRoadmapView: React.FC<LearningRoadmapViewProps> = ({ roadmap = [] }) => {
  if (!roadmap || roadmap.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
      <div className="space-y-1">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          Career Growth Plan
        </span>
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-1.5">
          Personalized Learning Roadmap & 30-Day Plan
        </h3>
        <p className="text-xs sm:text-sm text-slate-500">
          Prioritized skills sequence with practical projects to bridge remaining capability gaps.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {roadmap.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-3"
          >
            <div className="space-y-2">