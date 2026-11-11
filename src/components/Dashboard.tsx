import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Download,
  Printer,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  FileText,
  Briefcase,
  Sparkles,
  TrendingUp,
  KeyRound,
  ShieldAlert,
  ArrowRight,
  HelpCircle,
  Copy
} from 'lucide-react';
import { AnalysisResult } from '../types/analysis';
import { ScoreDashboard } from './ScoreDashboard';
import { SectionAnalysisView } from './SectionAnalysisView';
import { ResumeCorrectionsEditor } from './ResumeCorrectionsEditor';
import { ProjectImprovementsView } from './ProjectImprovementsView';
import { LearningRoadmapView } from './LearningRoadmapView';
import { generateAnalysisPDF } from '../utils/pdfGenerator';
import { saveReportToHistory } from '../services/historyStorage';

interface DashboardProps {
  data: AnalysisResult;
  onReset: () => void;
  onLoadSample?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ data, onReset, onLoadSample }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'editor' | 'roadmap'>('overview');
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    // Save report to history automatically
    if (data.scores || data.ats_score) {
      saveReportToHistory(data);
    }

    const score = data.scores?.ats_compatibility ?? data.ats_score;
    if (score && score >= 75) {
      confetti({
        particleCount: 50,
        spread: 55,
        origin: { y: 0.6 }
      });
    }
  }, [data]);

  const handleDownloadPDF = () => {
    generateAnalysisPDF(data);
  };
