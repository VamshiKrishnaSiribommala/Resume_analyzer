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