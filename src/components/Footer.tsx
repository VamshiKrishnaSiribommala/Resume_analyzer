import React from 'react';
import { FileCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
                <FileCheck className="w-4 h-4 stroke-[2.2]" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900">
                CareerFit<span className="text-blue-600">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
              Your Resume. Your Career. Your Next Opportunity. CareerFit AI provides intelligent resume and job description alignment powered by modern automated workflows.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="hover:text-blue-600 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('how-it-works')}
                  className="hover:text-blue-600 transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('features')}
                  className="hover:text-blue-600 transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="hover:text-blue-600 transition-colors"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Policies */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Legal & Privacy
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <span className="hover:text-blue-600 cursor-pointer">Privacy Policy</span>
              </li>
              <li>
                <span className="hover:text-blue-600 cursor-pointer">Terms of Service</span>
              </li>
              <li>
                <span className="text-xs text-slate-400">Untrusted Input Protection</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 CareerFit AI. All rights reserved.</p>
          <p className="text-center sm:text-right">
            AI-driven estimation tool. Not an official employer hiring portal.
          </p>
        </div>
      </div>
    </footer>
  );
};
