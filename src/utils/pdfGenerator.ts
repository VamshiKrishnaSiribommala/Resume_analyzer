import jsPDF from 'jspdf';
import { AnalysisResult } from '../types/analysis';

export function generateAnalysisPDF(data: AnalysisResult): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 20) {
      doc.addPage();
      y = 18;
      drawHeaderDecoration();
    }
  };

  const drawHeaderDecoration = () => {
    doc.setFillColor(23, 37, 84); // #172554 Deep Navy Blue
    doc.rect(0, 0, pageWidth, 4, 'F');
  };

  // Top accent bar
  drawHeaderDecoration();

  // Branding Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(23, 37, 84);
  doc.text('CAREERFIT AI', margin, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text('Intelligent Resume & ATS Alignment Comprehensive Report', margin, y + 5);

  const dateStr = data.analysis_date || new Date().toLocaleDateString('en-US');
  doc.text(`Date: ${dateStr}`, pageWidth - margin, y + 5, { align: 'right' });

  y += 12;

  // Divider