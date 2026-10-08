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

  // 3. PDF document
  if (fileName.endsWith('.pdf') || file.type === 'application/pdf') {
    try {
      // Dynamic import to keep bundle light and configure worker
      const pdfjsLib = await import('pdfjs-dist');
      // Set worker if not already set
      if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
      }

      const arrayBuffer = await file.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
      const pdf = await loadingTask.promise;

      let fullText = '';
      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();
        const pageStrings = textContent.items
          .map((item) => ('str' in item ? (item as { str: string }).str : ''))
          .filter(Boolean);
        fullText += pageStrings.join(' ') + '\n';
      }

      const trimmed = fullText.trim();
      if (trimmed.length > 0) {
        return trimmed;
      }
    } catch (err) {
      console.warn('PDF.js client extraction encountered an issue, trying text stream fallback:', err);
    }

    // Fallback simple stream regex extractor for raw PDF text
    try {
      const buffer = await file.arrayBuffer();
      const decoder = new TextDecoder('latin1');
      const text = decoder.decode(buffer);
      // Extract visible text inside parentheses in BT ... ET blocks: (text) Tj
      const matches = text.match(/\(([^)]+)\)\s*(?:Tj|'|")/g);
      if (matches && matches.length > 5) {
        return matches
          .map((m) => m.replace(/^[(]/, '').replace(/[)]\s*(?:Tj|'|")$/, ''))
          .join(' ')
          .replace(/\\r|\\n/g, ' ')
          .trim();
      }
    } catch {
      // ignore fallback
    }
  }

  return '';
}
