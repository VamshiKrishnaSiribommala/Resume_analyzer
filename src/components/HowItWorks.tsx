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