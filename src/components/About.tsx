import React from 'react';
import { Target, Users, Award, CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          {/* Header */}
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-100/60 px-3 py-1 rounded-full">
              Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Helping Candidates Make Smarter Career Decisions
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              CareerFit AI is designed to help job seekers understand how their resumes align with job opportunities. By comparing resume information with job requirements, our AI-powered platform provides actionable insights to support better applications and career preparation.
            </p>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
            <div className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-50/60">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-base mb-1">Precision Alignment</h4>
              <p className="text-xs text-slate-500 leading-normal">
                Direct semantic comparison against target responsibilities rather than generic buzzword counters.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-50/60">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-base mb-1">Empowering Job Seekers</h4>
              <p className="text-xs text-slate-500 leading-normal">
                Equipping college students, engineers, and experienced professionals with clear, confident resumes.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-50/60">
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mb-3">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-base mb-1">Actionable Growth</h4>
              <p className="text-xs text-slate-500 leading-normal">
                Prioritized next steps to close skill gaps and optimize phrasing for measurable hiring impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
