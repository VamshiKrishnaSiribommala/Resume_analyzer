import React, { useState } from 'react';
import { Sparkles, Loader2, ArrowRight, ShieldCheck, Zap, FileDown } from 'lucide-react';
import { NameInput } from './NameInput';
import { ResumeUpload } from './ResumeUpload';
import { JobDescriptionUpload } from './JobDescriptionUpload';
import {
  validateCandidateName,
  validateResumeFile,
  validateJobDescriptionFile
} from '../utils/fileValidation';

interface AnalysisFormProps {
  onSubmit: (candidateName: string, resumeFile: File, jdFile: File) => void;
  isLoading: boolean;
}

export const AnalysisForm: React.FC<AnalysisFormProps> = ({ onSubmit, isLoading }) => {
  const [candidateName, setCandidateName] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jdFile, setJdFile] = useState<File | null>(null);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const nameValidation = validateCandidateName(candidateName);
  const resumeValidation = validateResumeFile(resumeFile);
  const jdValidation = validateJobDescriptionFile(jdFile);

  const isFormValid =
    nameValidation.isValid && resumeValidation.isValid && jdValidation.isValid;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    if (!isFormValid || !resumeFile || !jdFile || isLoading) {
      return;
    }

    onSubmit(candidateName.trim(), resumeFile, jdFile);
  };

  return (
    <div id="analysis-form" className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      {/* Friendly, Simple Header */}
      <div className="text-center space-y-3 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Candidate Upload Portal</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Submit Resume & Job Details
        </h1>
        <p className="text-base text-slate-600 max-w-lg mx-auto">
          Enter your name, upload your resume, and paste the job description. All information will be forwarded directly to our AI agent for processing.
        </p>
      </div>

      {/* Main Clean Upload Card */}
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/70 border border-slate-200 p-6 sm:p-8 space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. Candidate Name */}
          <div>
            <NameInput
              value={candidateName}
              onChange={setCandidateName}
              error={attemptedSubmit ? nameValidation.error : undefined}
              isSubmittedAttempt={attemptedSubmit}
            />
          </div>

          {/* 2 & 3. Resume and Job Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            <div className="flex flex-col">
              <ResumeUpload
                file={resumeFile}
                onFileSelect={setResumeFile}
                error={attemptedSubmit ? resumeValidation.error : undefined}
              />
            </div>

            <div className="flex flex-col">
              <JobDescriptionUpload
                file={jdFile}
                onFileSelect={setJdFile}
                error={attemptedSubmit ? jdValidation.error : undefined}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={!isFormValid || isLoading}
              className={`w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2.5 transition-all shadow-md cursor-pointer ${
                isFormValid && !isLoading
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30 hover:shadow-blue-600/40 active:scale-99'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Submitting to AI Agent...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Submit to AI Agent</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* 3 Simple Value Badges */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 text-center text-xs text-slate-500 font-medium">
          <div className="flex items-center justify-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Fast Results</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Private & Safe</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <FileDown className="w-4 h-4 text-blue-500 shrink-0" />
            <span>Free PDF Report</span>
          </div>
        </div>
      </div>
    </div>
  );
};
