import React, { useState } from 'react';
import { Check, X, Copy, Download, Sparkles, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { ResumeCorrectionItem } from '../types/analysis';

interface ResumeCorrectionsEditorProps {
  corrections: ResumeCorrectionItem[];
  improvedSummary?: string;
  candidateName?: string;
}

export const ResumeCorrectionsEditor: React.FC<ResumeCorrectionsEditorProps> = ({
  corrections: initialCorrections,
  improvedSummary = '',
  candidateName = 'Candidate'
}) => {
  const [corrections, setCorrections] = useState<ResumeCorrectionItem[]>(initialCorrections);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedFull, setCopiedFull] = useState(false);

  const handleAction = (id: string, status: 'accepted' | 'rejected') => {
    setCorrections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  };

  const handleReset = (id: string) => {
    setCorrections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'pending' } : c))
    );
  };

  const copyText = (text: string, isSummary = false) => {
    navigator.clipboard.writeText(text);
    if (isSummary) {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } else {
      setCopiedFull(true);
      setTimeout(() => setCopiedFull(false), 2000);
    }
  };

  // Build live improved resume text combining accepted modifications
  const buildLiveResumeText = () => {
    let output = `${candidateName.toUpperCase()} - IMPROVED RESUME\n\n`;

    if (improvedSummary) {