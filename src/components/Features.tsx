import React from 'react';
import {
  ShieldAlert,
  GitCompare,
  AlertCircle,
  Cpu,
  Clock,
  GraduationCap,
  Sparkles,
  KeyRound,
  Compass
} from 'lucide-react';

export const Features: React.FC = () => {
  const featureList = [
    {
      title: 'ATS Compatibility Analysis',
      description: 'Accurately estimate how parseable and compatible your resume is against modern Applicant Tracking Systems.',
      icon: ShieldAlert,
      color: 'blue'
    },
    {
      title: 'Resume and JD Matching',
      description: 'Semantic vector matching between your experience sections and specific role requirements.',
      icon: GitCompare,
      color: 'indigo'
    },
    {
      title: 'Missing Skills Identification',
      description: 'Instantly uncover high-priority hard and soft skills requested by employers that are absent from your resume.',
      icon: AlertCircle,
      color: 'amber'
    },
    {
      title: 'Technical Skills Comparison',
      description: 'Detailed breakdown comparing candidate toolsets, languages, and frameworks against mandatory job qualifications.',
      icon: Cpu,
      color: 'purple'
    },
    {
      title: 'Experience Matching',
      description: 'Evaluate depth of tenure, leadership scale, and project responsibilities relative to seniority expectations.',
      icon: Clock,
      color: 'sky'
    },
    {
      title: 'Education Relevance',
      description: 'Assess degree alignment, academic credentials, and relevant coursework for specialized technical criteria.',
      icon: GraduationCap,
      color: 'emerald'
    },
    {
      title: 'Resume Improvement Recommendations',
      description: 'Targeted bullet-point enhancements, measurable metric phrasing, and structural advice to stand out.',
      icon: Sparkles,
      color: 'rose'
    },