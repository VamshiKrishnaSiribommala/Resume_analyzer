import React, { useRef, useState } from 'react';
import { UploadCloud, CheckCircle2, AlertCircle, X, RefreshCw } from 'lucide-react';
import {
  validateResumeFile,
  formatFileSize,
  getFileExtension
} from '../utils/fileValidation';

interface ResumeUploadProps {
  file: File | null;
  onFileSelect: (file: File | null) => void;
  error?: string;
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({
  file,
  onFileSelect,
  error
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const selected = files[0];
    const validation = validateResumeFile(selected);

    if (!validation.isValid) {
      setLocalError(validation.error || 'Please select a valid PDF or Word (.docx) file.');
      onFileSelect(null);
    } else {
      setLocalError(null);
      onFileSelect(selected);
    }
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
    setLocalError(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const activeError = localError || error;

  return (
    <div className="space-y-2 flex flex-col h-full">
      {/* Fixed height header for pixel-perfect alignment */}
      <div className="h-8 flex items-center justify-between">
        <label className="text-sm font-bold text-slate-800 flex items-center gap-1 whitespace-nowrap">
          <span>1. Upload Your Resume</span>
          <span className="text-rose-500">*</span>
        </label>
        <span className="text-xs text-slate-500 font-medium">
          PDF Only
        </span>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />

      {/* Main Drag & Drop Box */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragOver(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`h-[180px] w-full border-2 border-dashed rounded-2xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
          file
            ? 'border-emerald-400 bg-emerald-50/40'
            : isDragOver
            ? 'border-blue-500 bg-blue-50/70 scale-[1.01]'
            : activeError
            ? 'border-rose-300 bg-rose-50/30'
            : 'border-slate-300 hover:border-blue-500 hover:bg-blue-50/20 bg-slate-50/50'
        }`}
      >
        {file ? (
          <div className="w-full space-y-2">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-900 truncate max-w-[200px] mx-auto">
                {file.name}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {getFileExtension(file.name)} • {formatFileSize(file.size)}
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                Change
              </button>
              <button
                type="button"
                onClick={removeFile}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-3 h-3" />
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="w-11 h-11 rounded-2xl bg-white text-blue-600 shadow-xs border border-slate-200 mx-auto flex items-center justify-center">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-slate-800">
                <span className="text-blue-600 underline underline-offset-2">Click to browse</span> or drop file
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Supports PDF resume (max 10 MB)
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer / Error row with fixed min-height for uniform alignment */}
      <div className="min-h-[20px] flex items-center">
        {activeError ? (
          <p className="text-xs text-rose-600 font-medium flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{activeError}</span>
          </p>
        ) : (
          <span className="text-[11px] text-slate-400">
            {file ? '✓ File ready for analysis' : 'Maximum file size: 10 MB'}
          </span>
        )}
      </div>
    </div>
  );
};
