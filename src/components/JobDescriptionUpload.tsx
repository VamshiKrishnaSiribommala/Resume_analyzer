import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface JobDescriptionUploadProps {
  file: File | null;
  onFileSelect: (file: File | null) => void;
  error?: string;
}

export const JobDescriptionUpload: React.FC<JobDescriptionUploadProps> = ({
  onFileSelect,
  error
}) => {
  const [textValue, setTextValue] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setTextValue(val);

    const trimmed = val.trim();
    if (trimmed.length === 0) {
      onFileSelect(null);
      setLocalError(null);
    } else if (trimmed.length < 15) {
      onFileSelect(null);
      setLocalError('Please enter at least a few lines of the job description.');
    } else {
      setLocalError(null);
      const blob = new Blob([trimmed], { type: 'text/plain' });
      const txtFile = new File([blob], 'job_description.txt', { type: 'text/plain' });
      onFileSelect(txtFile);
    }
  };

  const activeError = localError || error;

  return (
    <div className="space-y-2 flex flex-col h-full">
      {/* Fixed height header (h-8) matching Resume column */}
      <div className="h-8 flex items-center justify-between">
        <label
          htmlFor="job-description-text"
          className="text-sm font-bold text-slate-800 flex items-center gap-1 whitespace-nowrap"
        >
          <span>2. Job Description</span>
          <span className="text-rose-500">*</span>
        </label>
        <span className="text-xs text-slate-400 font-medium">
          Paste Text
        </span>
      </div>

      {/* Pure Text Area - exact h-[180px] to match Resume box */}
      <div className="h-[180px] w-full relative">
        <textarea
          id="job-description-text"
          value={textValue}
          onChange={handleTextChange}
          placeholder="Paste the job description, key responsibilities, or requirements here (e.g. from LinkedIn, Indeed)..."
          className={`w-full h-full p-3.5 text-xs text-slate-800 rounded-2xl border transition-all resize-none placeholder:text-slate-400 focus:outline-hidden ${
            textValue.trim().length >= 15
              ? 'border-emerald-400 bg-emerald-50/20 focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/10'
              : activeError
              ? 'border-rose-300 bg-rose-50/20 focus:border-rose-500'
              : 'border-slate-300 hover:border-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10 bg-slate-50/50 focus:bg-white'
          }`}
        />
      </div>

      {/* Footer / Error row with fixed min-height for uniform alignment */}
      <div className="min-h-[20px] flex items-center justify-between text-[11px]">
        {activeError ? (
          <p className="text-xs text-rose-600 font-medium flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{activeError}</span>
          </p>
        ) : textValue.trim().length >= 15 ? (
          <span className="text-emerald-600 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>{textValue.trim().length} characters entered</span>
          </span>
        ) : (
          <span className="text-slate-400">
            Paste the job requirements from the job posting
          </span>
        )}
      </div>
    </div>
  );
};
