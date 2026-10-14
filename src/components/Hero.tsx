import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Sparkles, FileText, Briefcase } from 'lucide-react';

interface HeroProps {
  onAnalyzeClick: () => void;
  onHowItWorksClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onAnalyzeClick, onHowItWorksClick }) => {
  return (
    <section id="hero" className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-blue-200/40 via-indigo-100/30 to-purple-100/20 blur-3xl -z-10 pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Heading and CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
              <span>AI-Powered Career Intelligence</span>
              <span className="w-1 h-1 rounded-full bg-blue-400"></span>
              <span className="text-slate-500 font-normal">n8n Automation Engine</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] tracking-tight leading-[1.12]">
              Get Your Resume Ready for Your{' '}
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Dream Job.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-[#64748B] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Discover how well your resume matches a job description. Identify missing skills, improve your ATS compatibility, and receive AI-powered recommendations to stand out.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onAnalyzeClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-base text-white bg-blue-600 hover:bg-blue-700 active:scale-98 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 transition-all duration-150 cursor-pointer"
              >
                <span>Analyze My Resume</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={onHowItWorksClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-base text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 active:scale-98 shadow-xs hover:border-slate-300 transition-all cursor-pointer"
              >
                <span>How It Works</span>
              </button>
            </div>

            {/* Trust Statement */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-y-3 gap-x-6 text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Smart Resume Analysis</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                <Zap className="w-4 h-4 text-blue-600" />
                <span>Actionable Career Insights</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                <span>Private & Secure Uploads</span>
              </div>
            </div>
          </div>

          {/* Right Column: Custom CSS & SVG Architecture Diagram */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/70 border border-slate-200 relative">
              {/* Top Bar with mock dots */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="text-[11px] font-mono text-slate-400 font-medium">
                  workflow.n8n.cloud
                </div>
              </div>

              {/* Graphic Flow Representation */}
              <div className="space-y-4">
                {/* 2 Documents Header */}