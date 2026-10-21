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