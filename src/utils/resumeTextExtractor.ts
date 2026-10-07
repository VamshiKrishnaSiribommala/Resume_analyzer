import * as mammoth from 'mammoth';

/**
 * Extracts human-readable plain text from PDF, DOCX, or TXT files directly in the browser
 */
export async function extractTextFromFile(file: File): Promise<string> {
  const fileName = file.name.toLowerCase();

  // 1. Plain text file
  if (fileName.endsWith('.txt') || file.type.includes('text')) {
    try {
      return await file.text();
    } catch {
      return '';
    }
  }

  // 2. Word document (.docx)
  if (fileName.endsWith('.docx')) {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      return result.value?.trim() || '';
    } catch (err) {
      console.warn('Could not extract text from docx via mammoth:', err);
    }
  }
