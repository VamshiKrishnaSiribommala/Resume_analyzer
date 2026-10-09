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
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  // Candidate Overview Card
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(margin, y, contentWidth, 26, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(`Candidate: ${data.candidate_name || 'N/A'}`, margin + 6, y + 8);

  if (data.target_job_title) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(37, 99, 235);
    doc.text(`Target Role: ${data.target_job_title}`, pageWidth - margin - 6, y + 8, { align: 'right' });
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`Resume: ${data.resume_filename || 'Uploaded Resume'}`, margin + 6, y + 15);
  doc.text(`Overall Assessment: ${data.overall_assessment || 'Comprehensive Evaluation'}`, margin + 6, y + 21);

  y += 32;

  // SECTION 2: Key Scores Row
  const atsScore = data.scores?.ats_compatibility ?? data.ats_score ?? 75;
  const jobMatch = data.scores?.job_match ?? data.match_percentage ?? 70;
  const boxWidth = (contentWidth - 6) / 2;

  // ATS Score Box
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, boxWidth, 26, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('ATS COMPATIBILITY SCORE', margin + 6, y + 7);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  if (atsScore >= 80) doc.setTextColor(22, 163, 74);
  else if (atsScore >= 60) doc.setTextColor(37, 99, 235);
  else if (atsScore >= 40) doc.setTextColor(217, 119, 6);