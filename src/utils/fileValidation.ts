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