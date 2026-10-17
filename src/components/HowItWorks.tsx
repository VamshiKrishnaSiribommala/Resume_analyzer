import React from 'react';
import { UploadCloud, FileSearch, Sparkles, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Upload Your Resume',
      description: 'Upload your latest resume in PDF or DOCX format.',
      icon: UploadCloud,
      color: 'blue'
    },
    {
      number: '02',
      title: 'Add Job Description',
      description: 'Provide the job description for the role you are targeting.',
      icon: FileSearch,
      color: 'indigo'
    },
    {
      number: '03',
      title: 'Get AI Insights',
      description: 'Receive a detailed comparison, ATS compatibility score, missing skills, and personalized recommendations.',
      icon: Sparkles,
      color: 'emerald'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-100/60 px-3 py-1 rounded-full">
            Simple 3-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            How CareerFit AI Works
          </h2>
          <p className="text-base sm:text-lg text-[#64748B]">
            From document upload to deep automated insights in seconds, powered by specialized AI workflow orchestration.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between"
              >
                {/* Step badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    step.color === 'blue'
                      ? 'bg-blue-100 text-blue-600'
                      : step.color === 'indigo'
                      ? 'bg-indigo-100 text-indigo-600'
                      : 'bg-emerald-100 text-emerald-600'
                  }`}>
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <span className="text-3xl font-black text-slate-200 tracking-tighter">
                    {step.number}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow indicator between cards on desktop */}
                {idx < 2 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-slate-400 bg-white p-1 rounded-full shadow-xs border border-slate-200">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
