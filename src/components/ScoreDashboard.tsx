import React from 'react';
import { DetailedScores } from '../types/analysis';
import { ScoreCard } from './ScoreCard';
import { Cpu, Clock, GraduationCap, FolderGit2, KeyRound, GitCompare } from 'lucide-react';

interface ScoreDashboardProps {
  scores?: DetailedScores;
  atsScore?: number | null;
  matchPercentage?: number | null;
}

export const ScoreDashboard: React.FC<ScoreDashboardProps> = ({
  scores,
  atsScore,
  matchPercentage
}) => {
  const finalAts = scores?.ats_compatibility ?? atsScore ?? 75;
  const finalJobMatch = scores?.job_match ?? matchPercentage ?? 70;

  const scoreMetrics = [
    {
      title: 'Keyword Match',
      score: scores?.keyword_match ?? 72,
      icon: KeyRound,
      color: 'bg-blue-600',
      textColor: 'text-blue-700'
    },
    {