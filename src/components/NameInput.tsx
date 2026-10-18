import React from 'react';
import { User, AlertCircle, CheckCircle2 } from 'lucide-react';
import { validateCandidateName } from '../utils/fileValidation';

interface NameInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  isSubmittedAttempt?: boolean;
}

export const NameInput: React.FC<NameInputProps> = ({
  value,
  onChange,
  error,
  isSubmittedAttempt = false
}) => {
  const validation = validateCandidateName(value);
  const showError = (isSubmittedAttempt || value.length > 0) && !validation.isValid;
  const isSuccess = validation.isValid && value.trim().length >= 2;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor="candidate-name"
          className="block text-sm font-bold text-slate-800"
        >
          Full Name <span className="text-rose-500">*</span>
        </label>
        <span className="text-xs text-slate-400 font-medium">
          Required for personalized report
        </span>
      </div>
