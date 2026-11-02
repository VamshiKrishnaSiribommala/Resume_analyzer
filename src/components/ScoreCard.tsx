import React from 'react';

interface ScoreCardProps {
  score: number | null | undefined;
  title?: string;
  subtitle?: string;
}

export const ScoreCard: React.FC<ScoreCardProps> = ({
  score,
  title = 'ATS Compatibility Score',
  subtitle = 'Estimated keyword parseability and formatting alignment'
}) => {
  const hasScore = score !== null && score !== undefined;
  const numScore = hasScore ? Math.min(100, Math.max(0, score)) : 0;

  // Color selection according to prompt:
  // 80–100: Green (#16A34A)
  // 60–79: Blue (#2563EB)
  // 40–59: Orange (#D97706)
  // 0–39: Red (#DC2626)
  let strokeColor = '#16A34A';
  let badgeBg = 'bg-emerald-50 text-emerald-800 border-emerald-200';
  let tierLabel = 'Excellent Match';

  if (!hasScore) {
    strokeColor = '#94A3B8';
    badgeBg = 'bg-slate-100 text-slate-700 border-slate-200';
    tierLabel = 'Data Pending';
  } else if (numScore >= 80) {
    strokeColor = '#16A34A';
    badgeBg = 'bg-emerald-50 text-emerald-800 border-emerald-200';
    tierLabel = 'Strong ATS Alignment';
  } else if (numScore >= 60) {
    strokeColor = '#2563EB';
    badgeBg = 'bg-blue-50 text-blue-800 border-blue-200';
    tierLabel = 'Moderate Alignment';
  } else if (numScore >= 40) {
    strokeColor = '#D97706';
    badgeBg = 'bg-amber-50 text-amber-800 border-amber-200';
    tierLabel = 'Needs Revision';
  } else {
    strokeColor = '#DC2626';
    badgeBg = 'bg-rose-50 text-rose-800 border-rose-200';
    tierLabel = 'Low ATS Compatibility';
  }

  // SVG Circular calculation
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const offset = hasScore
    ? circumference - (numScore / 100) * circumference
    : circumference;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center justify-between text-center relative overflow-hidden shadow-xs">
      <div className="space-y-1 mb-4">
        <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeBg}`}>
          {tierLabel}
        </span>
        <h3 className="text-base font-bold text-slate-900 mt-2">{title}</h3>
        <p className="text-xs text-slate-500 max-w-xs">{subtitle}</p>
      </div>

      {/* Circular Progress SVG */}