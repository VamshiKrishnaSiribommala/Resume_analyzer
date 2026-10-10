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
  else doc.setTextColor(220, 38, 38);
  doc.text(`${atsScore} / 100`, margin + 6, y + 18);

  // Job Match Box
  doc.roundedRect(margin + boxWidth + 6, y, boxWidth, 26, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('OVERALL JOB MATCH', margin + boxWidth + 12, y + 7);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(124, 58, 237);
  doc.text(`${jobMatch}%`, margin + boxWidth + 12, y + 18);

  y += 34;

  const drawSectionTitle = (title: string) => {
    checkPageBreak(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(23, 37, 84);
    doc.text(title, margin, y);
    y += 5;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.4);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;
  };

  // Matched Keywords
  if (data.matched_keywords && data.matched_keywords.length > 0) {
    drawSectionTitle('Matched Keywords');
    const kwList = data.matched_keywords.map(k => typeof k === 'string' ? k : k.keyword);
    const text = kwList.join('  •  ');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(22, 101, 52);
    const split = doc.splitTextToSize(text, contentWidth - 4);
    checkPageBreak(split.length * 5 + 4);
    doc.text(split, margin + 2, y);
    y += split.length * 5 + 6;
  }

  // Missing Keywords
  if (data.missing_keywords && data.missing_keywords.length > 0) {
    drawSectionTitle('Missing Job Keywords & Skills Gaps');
    const kwList = data.missing_keywords.map(k => typeof k === 'string' ? k : k.keyword);
    const text = kwList.join('  •  ');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(180, 83, 9);
    const split = doc.splitTextToSize(text, contentWidth - 4);
    checkPageBreak(split.length * 5 + 4);
    doc.text(split, margin + 2, y);
    y += split.length * 5 + 6;
  }

  // Improved Professional Summary
  if (data.improved_professional_summary) {
    drawSectionTitle('Polished Professional Summary');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    const split = doc.splitTextToSize(data.improved_professional_summary, contentWidth - 4);
    checkPageBreak(split.length * 5 + 4);
    doc.text(split, margin + 2, y);
    y += split.length * 5 + 6;
  }

  // Resume Corrections
  if (data.resume_corrections && data.resume_corrections.length > 0) {
    drawSectionTitle('High-Impact Resume Corrections');
    for (const corr of data.resume_corrections.slice(0, 6)) {
      checkPageBreak(18);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(220, 38, 38);
      doc.text(`Original: "${corr.original_sentence}"`, margin + 2, y);
      y += 5;

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(22, 163, 74);
      doc.text(`Suggested: "${corr.suggested_revision}"`, margin + 2, y);
      y += 5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(`Reason: ${corr.reason} (${corr.expected_benefit})`, margin + 2, y);
      y += 7;
    }
  }

  // Top 5 Improvements
  if (data.top_five_improvements && data.top_five_improvements.length > 0) {
    drawSectionTitle('Top Strategic Improvements');
    for (let i = 0; i < data.top_five_improvements.length; i++) {
      checkPageBreak(10);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(37, 99, 235);
      doc.text(`${i + 1}.`, margin + 2, y);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(30, 41, 59);
      const split = doc.splitTextToSize(data.top_five_improvements[i], contentWidth - 10);
      doc.text(split, margin + 8, y);
      y += split.length * 4.5 + 2;
    }
    y += 4;
  }

  // Final Recommendation
  if (data.final_recommendation || data.recommendation) {
    drawSectionTitle('Final Recommendation & Strategic Assessment');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    const recText = data.final_recommendation || data.recommendation || '';
    const split = doc.splitTextToSize(recText, contentWidth - 4);
    checkPageBreak(split.length * 5 + 4);
    doc.text(split, margin + 2, y);
    y += split.length * 5 + 6;
  }

  // Page numbering and footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      'Generated by CareerFit AI – Intelligent Resume & Career Analysis Platform',
      margin,
      pageHeight - 8
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 8, {
      align: 'right'
    });
  }

  const safeFilename = (data.candidate_name || 'Candidate')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_');
  doc.save(`CareerFit_AI_Full_Report_${safeFilename}.pdf`);
}
