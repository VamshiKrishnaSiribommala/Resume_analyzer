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

      <div className="relative rounded-xl shadow-xs">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
          <User className="h-5 w-5" />
        </div>

        <input
          id="candidate-name"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="e.g. Alexandra Vance"
          className={`block w-full rounded-xl border bg-white pl-11 pr-10 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden transition-all duration-150 ${
            showError
              ? 'border-rose-400 focus:border-rose-500 focus:ring-3 focus:ring-rose-500/20'
              : isSuccess
              ? 'border-emerald-400 focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/20'
              : 'border-slate-300 focus:border-blue-600 focus:ring-3 focus:ring-blue-600/20'
          }`}
        />

        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5">
          {showError && <AlertCircle className="h-5 w-5 text-rose-500" />}
          {isSuccess && <CheckCircle2 className="h-5 w-5 text-emerald-500" />}
        </div>
      </div>

      {showError && (
        <p className="text-xs text-rose-600 font-medium flex items-center gap-1.5 mt-1.5">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{error || validation.error}</span>
        </p>
      )}
    </div>
  );
};
