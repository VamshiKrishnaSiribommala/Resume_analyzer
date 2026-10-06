export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export const RESUME_ACCEPTED_EXTENSIONS = ['.pdf', '.docx'];
export const RESUME_ACCEPTED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword'
];

export const JD_ACCEPTED_EXTENSIONS = ['.pdf', '.docx', '.txt'];
export const JD_ACCEPTED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
  'text/plain'
];

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export function validateCandidateName(name: string): ValidationResult {
  const trimmed = name.trim();
  if (!trimmed) {
    return { isValid: false, error: 'Full name is required.' };
  }
  if (trimmed.length < 2) {
    return { isValid: false, error: 'Full name must be at least 2 characters.' };
  }
  if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
    return { isValid: false, error: 'Name should only contain letters, spaces, hyphens, or periods.' };
  }
  return { isValid: true };
}

export function validateResumeFile(file: File | null): ValidationResult {
  if (!file) {
    return { isValid: false, error: 'Please upload your resume.' };
  }

  if (file.size === 0) {
    return { isValid: false, error: 'Selected resume file is empty.' };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      isValid: false,
      error: `Resume file exceeds 10 MB limit (${formatFileSize(file.size)}). Please upload a smaller file.`
    };
  }

  const fileName = file.name.toLowerCase();
  const hasValidExt = RESUME_ACCEPTED_EXTENSIONS.some((ext) => fileName.endsWith(ext));
  const hasValidMime = file.type ? RESUME_ACCEPTED_MIME_TYPES.includes(file.type) : true;

  if (!hasValidExt && !hasValidMime) {
    return {
      isValid: false,
      error: 'Invalid resume format. Only PDF and DOCX files are supported.'
    };
  }

  return { isValid: true };
}

export function validateJobDescriptionFile(file: File | null): ValidationResult {
  if (!file) {
    return { isValid: false, error: 'Please upload the job description.' };
  }

  if (file.size === 0) {
    return { isValid: false, error: 'Selected job description file is empty.' };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      isValid: false,
      error: `Job description file exceeds 10 MB limit (${formatFileSize(file.size)}). Please upload a smaller file.`
    };
  }

  const fileName = file.name.toLowerCase();
  const hasValidExt = JD_ACCEPTED_EXTENSIONS.some((ext) => fileName.endsWith(ext));
  const hasValidMime = file.type ? JD_ACCEPTED_MIME_TYPES.includes(file.type) : true;

  if (!hasValidExt && !hasValidMime) {
    return {
      isValid: false,
      error: 'Invalid job description format. Only PDF, DOCX, and TXT files are supported.'
    };
  }

  return { isValid: true };
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function getFileExtension(filename: string): string {
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop()?.toUpperCase() || '' : '';
}
