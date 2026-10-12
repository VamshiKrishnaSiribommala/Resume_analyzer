import React from 'react';
import { FileCheck, Sparkles, History } from 'lucide-react';

interface NavbarProps {
  onReset?: () => void;
  showReset?: boolean;
  onOpenHistory?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReset, showReset, onOpenHistory }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={onReset}
          className="flex items-center gap-2.5 cursor-pointer select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
            <FileCheck className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">
              CareerFit<span className="text-blue-600"> AI</span>
            </span>
          </div>
        </div>

        {/* Right side simple badge / action */}