import React from 'react';
import {
  ShieldAlert,
  GitCompare,
  AlertCircle,
  Cpu,
  Clock,
  GraduationCap,
  Sparkles,
  KeyRound,
  Compass
} from 'lucide-react';

export const Features: React.FC = () => {
  const featureList = [
    {
      title: 'ATS Compatibility Analysis',
      description: 'Accurately estimate how parseable and compatible your resume is against modern Applicant Tracking Systems.',
      icon: ShieldAlert,
      color: 'blue'
    },
    {
      title: 'Resume and JD Matching',
      description: 'Semantic vector matching between your experience sections and specific role requirements.',
      icon: GitCompare,
      color: 'indigo'
    },
    {
      title: 'Missing Skills Identification',
      description: 'Instantly uncover high-priority hard and soft skills requested by employers that are absent from your resume.',
      icon: AlertCircle,
      color: 'amber'
    },
    {
      title: 'Technical Skills Comparison',
      description: 'Detailed breakdown comparing candidate toolsets, languages, and frameworks against mandatory job qualifications.',
      icon: Cpu,
      color: 'purple'
    },
    {
      title: 'Experience Matching',
      description: 'Evaluate depth of tenure, leadership scale, and project responsibilities relative to seniority expectations.',
      icon: Clock,
      color: 'sky'
    },
    {
      title: 'Education Relevance',
      description: 'Assess degree alignment, academic credentials, and relevant coursework for specialized technical criteria.',
      icon: GraduationCap,
      color: 'emerald'
    },
    {
      title: 'Resume Improvement Recommendations',
      description: 'Targeted bullet-point enhancements, measurable metric phrasing, and structural advice to stand out.',
      icon: Sparkles,
      color: 'rose'
    },
    {
      title: 'Keyword Optimization',
      description: 'Discover high-frequency search keywords recruiters search for, ready to naturally weave into your profile.',
      icon: KeyRound,
      color: 'amber'
    },
    {
      title: 'Personalized Career Insights',
      description: 'Tailored strategic recommendations on bridge certifications, portfolio items, and interview positioning.',
      icon: Compass,
      color: 'blue'
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Comprehensive Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Designed for Modern Job Seekers
          </h2>
          <p className="text-base sm:text-lg text-[#64748B]">
            Everything you need to audit, optimize, and align your resume before clicking apply.
          </p>
        </div>

        {/* 9 Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureList.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl border border-slate-200/90 bg-white hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-200 group flex flex-col justify-start"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200 mb-4">
                  <Icon className="w-6 h-6 stroke-[2]" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {f.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
