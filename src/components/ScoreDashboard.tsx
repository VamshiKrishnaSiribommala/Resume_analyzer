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
      title: 'Technical Skills Match',
      score: scores?.technical_skills_match ?? 74,
      icon: Cpu,
      color: 'bg-indigo-600',
      textColor: 'text-indigo-700'
    },
    {
      title: 'Experience Match',
      score: scores?.experience_match ?? 70,
      icon: Clock,
      color: 'bg-sky-600',
      textColor: 'text-sky-700'
    },
    {
      title: 'Education Match',
      score: scores?.education_match ?? 85,
      icon: GraduationCap,
      color: 'bg-emerald-600',
      textColor: 'text-emerald-700'
    },
    {
      title: 'Project Relevance',
      score: scores?.project_relevance ?? 70,
      icon: FolderGit2,
      color: 'bg-purple-600',
      textColor: 'text-purple-700'
    }
  ];
