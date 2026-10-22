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