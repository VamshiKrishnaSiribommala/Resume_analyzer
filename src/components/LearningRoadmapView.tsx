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
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    item.priority === 'High'
                      ? 'bg-rose-100 text-rose-700 border border-rose-200'
                      : item.priority === 'Medium'
                      ? 'bg-amber-100 text-amber-700 border border-amber-200'
                      : 'bg-blue-100 text-blue-700 border border-blue-200'
                  }`}
                >
                  {item.priority} Priority
                </span>

                {item.is_job_required ? (
                  <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                    Role Prerequisite
                  </span>
                ) : (
                  <span className="text-[10px] font-medium text-slate-400">
                    Recommended
                  </span>
                )}
              </div>

              <h4 className="font-bold text-slate-900 text-base">{item.skill}</h4>

              {item.thirty_day_goal && (
                <div className="text-xs text-slate-600 flex items-start gap-1.5 pt-1">
                  <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>30-Day Goal:</strong> {item.thirty_day_goal}</span>
                </div>
              )}
            </div>

            {item.practical_project && (
              <div className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200 space-y-1">
                <span className="font-semibold text-slate-800 flex items-center gap-1 text-[11px]">
                  <Hammer className="w-3 h-3 text-slate-500" /> Practical Project:
                </span>
                <p className="text-[11px] text-slate-600 leading-relaxed">{item.practical_project}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
