import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AnalysisForm } from './components/AnalysisForm';
import { LoadingScreen } from './components/LoadingScreen';
import { SubmissionSuccess } from './components/SubmissionSuccess';
import { Dashboard } from './components/Dashboard';
import { HistoryModal } from './components/HistoryModal';
import { AnalysisResult, HistoryReportItem } from './types/analysis';
import { submitResumeAnalysis, WebhookError } from './services/webhookService';
import {
  getSavedReports,
  deleteReportFromHistory,
  clearReportHistory
} from './services/historyStorage';

export const App: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [webhookError, setWebhookError] = useState<WebhookError | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [savedReports, setSavedReports] = useState<HistoryReportItem[]>([]);

  const [lastSubmission, setLastSubmission] = useState<{
    candidateName: string;
    resumeFile: File;
    jdFile: File;
  } | null>(null);

  const [abortController, setAbortController] = useState<AbortController | null>(null);

  useEffect(() => {
    setSavedReports(getSavedReports());
  }, [analysisResult, isSubmitted]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('view') === 'dashboard') {
      handleDemoPreview();
    }
  }, []);

  const handleFormSubmit = async (
    candidateName: string,
    resumeFile: File,
    jdFile: File
  ) => {
    setLastSubmission({ candidateName, resumeFile, jdFile });
    setWebhookError(null);
    setIsSubmitting(true);

    const controller = new AbortController();
    setAbortController(controller);

    try {
      const result = await submitResumeAnalysis(
        candidateName,
        resumeFile,
        jdFile,
        controller.signal
      );
      setIsSubmitting(false);

      // Always transition to the clean Submission confirmation screen
      setIsSubmitted(true);
      setShowDashboard(false);

      if (!result.isAsync) {
        setAnalysisResult(result);
      } else {
        setAnalysisResult(null);
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: unknown) {
      setIsSubmitting(false);
      setWebhookError(err as WebhookError);
    }
  };

  const handleRetry = () => {
    if (lastSubmission) {
      handleFormSubmit(
        lastSubmission.candidateName,
        lastSubmission.resumeFile,
        lastSubmission.jdFile
      );
    }
  };

  const handleCancelLoading = () => {
    if (abortController) {
      abortController.abort();
    }
    setIsSubmitting(false);
    setWebhookError(null);
  };

  const handleResetToForm = () => {
    setIsSubmitted(false);
    setShowDashboard(false);
    setAnalysisResult(null);
    setWebhookError(null);
    setLastSubmission(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectHistoryReport = (report: HistoryReportItem) => {
    setAnalysisResult(report.data);
    setShowDashboard(true);
    setIsSubmitted(false);
    setHistoryOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteHistory = (id: string) => {
    deleteReportFromHistory(id);
    setSavedReports(getSavedReports());
  };

  const handleClearHistory = () => {
    clearReportHistory();
    setSavedReports([]);
  };

  const handleDemoPreview = () => {
    const candidateName = lastSubmission?.candidateName || 'Vamshi Krishna Siribommala';
    const resumeName = lastSubmission?.resumeFile?.name || 'Vamshi_Krishna_Resume.pdf';
    const jdName = lastSubmission?.jdFile?.name || 'Job_Description.txt';

    setAnalysisResult({
      success: true,
      candidate_name: candidateName,
      target_job_title: 'Senior Full-Stack Software Engineer',
      overall_assessment: 'Strong Candidate Match with High Technical Alignment',
      scores: {
        ats_compatibility: 88,
        job_match: 84,
        keyword_match: 86,
        technical_skills_match: 89,
        experience_match: 82,
        education_match: 92,
        project_relevance: 85
      },
      ats_score: 88,
      match_percentage: 84,
      matched_keywords: [
        'React',
        'TypeScript',
        'Node.js',
        'PostgreSQL',
        'REST APIs',
        'Tailwind CSS',
        'Git',
        'Unit Testing'
      ],
      missing_keywords: [
        'Kubernetes Cluster Orchestration',
        'AWS CloudFormation / Terraform',
        'GraphQL Schema Federation'
      ],
      partial_matches: [
        'Docker (Local compose used; production container orchestration missing)',
        'CI/CD (GitHub Actions configured; enterprise Jenkins pipelines missing)'
      ],
      section_analysis: [
        {
          section_name: 'Professional Summary',
          score: 85,
          what_is_good: 'Concise, clearly defines full-stack scope and years of experience.',
          what_is_missing: 'Could state target senior architectural leadership focus.',
          what_to_correct: 'Replace passive phrases with strong engineering achievements.',
          recommendation: 'Highlight 5+ years building distributed SaaS products with measurable latency reductions.'
        },
        {
          section_name: 'Work Experience',
          score: 88,
          what_is_good: 'Strong action verbs, clearly stated frontend & API responsibilities.',
          what_is_missing: 'Missing concrete performance metrics (e.g. latency, throughput).',
          what_to_correct: 'Group technical stack tags under each role experience block.',
          recommendation: 'Quantify impact (e.g. "reduced bundle size by 35% and improved page speed").'
        },
        {
          section_name: 'Technical Skills',
          score: 92,
          what_is_good: 'Clean categorized groupings (Languages, Frameworks, Databases, Tools).',
          what_is_missing: 'Cloud infrastructure keywords (AWS ECS/EKS).',
          what_to_correct: 'Omit outdated legacy libraries to keep modern focus sharp.',
          recommendation: 'Position TypeScript, React, and Node.js at the top of the skills section.'
        },
        {
          section_name: 'Projects & Portfolio',
          score: 84,
          what_is_good: 'High-relevance full-stack projects showcasing modern stack.',
          what_is_missing: 'Live deployment URLs and repository links.',
          what_to_correct: 'Clarify individual architectural contributions versus team efforts.',
          recommendation: 'Emphasize architectural trade-offs made during API design.'
        },
        {
          section_name: 'Education & Certifications',
          score: 95,
          what_is_good: 'B.S. in Computer Science aligns directly with role prerequisites.',
          what_is_missing: 'Ongoing AWS or cloud certifications.',
          what_to_correct: 'None. Clean and appropriately formatted.',
          recommendation: 'Keep as a concise footer block.'
        }
      ],
      resume_corrections: [
        {
          id: 'corr_1',
          section: 'Experience',
          original_sentence: 'Worked on building new features for our frontend customer web application using React.',
          suggested_revision: 'Architected and deployed customer-facing responsive interfaces in React and TypeScript, accelerating user onboarding by 28%.',
          reason: 'Weak verb "Worked on" replaced with high-impact action verb "Architected and deployed".',
          expected_benefit: 'Demonstrates senior ownership and quantifiable business value for ATS screening.',
          status: 'pending'
        },
        {
          id: 'corr_2',
          section: 'Experience',
          original_sentence: 'Responsible for writing backend REST endpoints in Node.js and connecting to PostgreSQL database.',
          suggested_revision: 'Designed high-throughput RESTful microservices in Node.js with optimized PostgreSQL query indexing, achieving sub-100ms response times.',
          reason: 'Passive "Responsible for" replaced with technical achievement stating measurable latency benchmarks.',
          expected_benefit: 'Highlights database optimization and production scale qualifications.',
          status: 'pending'
        },
        {
          id: 'corr_3',
          section: 'Projects',
          original_sentence: 'Built an e-commerce platform with React and Stripe integration for payments.',
          suggested_revision: 'Engineered a full-stack e-commerce platform with React, Node.js, and Stripe API, processing test transactions with secure idempotent webhook verification.',
          reason: 'Expands technical depth around payment security and webhook reliability.',
          expected_benefit: 'Directly matches backend API integration criteria in job description.',
          status: 'pending'
        }
      ],
      improved_professional_summary:
        'Results-driven Senior Full-Stack Engineer with 5+ years of experience architecting high-performance web applications using React, TypeScript, and Node.js. Proven track record in designing scalable RESTful microservices, optimizing database performance, and driving developer velocity through automated CI/CD pipelines.',
      project_improvements: [
        {
          project_name: 'Cloud-Native Analytics Dashboard',
          current_description: 'A web dashboard showing analytics charts and reports.',
          recommended_description: 'Interactive analytics platform featuring real-time data streaming, dynamic chart visualizations, and role-based access control.',
          suggested_keywords: ['WebSockets', 'Chart.js', 'Redis Caching', 'Role-Based Access Control'],
          measurable_outcomes: 'Rendered 50k+ daily data events with zero frame-rate drop.',
          additional_features: 'Add automated PDF export report feature to demonstrate full-cycle utility.'
        }
      ],
      learning_roadmap: [
        {
          priority: 'High',
          skill: 'AWS Cloud Deployment (ECS / Fargate)',
          practical_project: 'Deploy a containerized Node.js API with automated CI/CD to AWS ECS using Fargate.',
          thirty_day_goal: 'Containerize an app and run it live behind an Application Load Balancer.',
          is_job_required: true
        },
        {
          priority: 'Medium',
          skill: 'GraphQL & Apollo Federation',
          practical_project: 'Build a unified GraphQL gateway aggregating customer and inventory REST microservices.',
          thirty_day_goal: 'Complete schema stitching and implement cached query resolvers.',
          is_job_required: false
        },
        {
          priority: 'Low',
          skill: 'Kubernetes Fundamentals (k8s)',
          practical_project: 'Create local Minikube deployment manifests with ConfigMaps and Secrets.',
          thirty_day_goal: 'Understand pod autoscaling and ingress controllers.',
          is_job_required: false
        }
      ],
      top_five_improvements: [
        'Replace passive phrases like "worked on" with active impact verbs like "architected", "engineered", and "optimized".',
        'Incorporate target job keywords (AWS ECS, Docker, REST APIs, Microservices) into your experience bullet points.',
        'Add quantifiable metrics (e.g. "reduced latency by 35%", "scaled to 50k daily active users") to project accomplishments.',
        'Adopt the improved Professional Summary to immediately establish senior engineering credibility.',
        'Group technical competencies into clear categories (Languages, Frameworks, Cloud, Databases) at the top of your resume.'
      ],
      final_recommendation:
        'Your profile has exceptionally strong frontend and core API foundations. Accepting the 3 suggested sentence enhancements and highlighting cloud deployment experience will position your application in the top tier of candidates for this role.',
      analysis_date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      resume_filename: resumeName,
      jd_filename: jdName
    });

    setIsSubmitting(false);
    setIsSubmitted(false);
    setShowDashboard(true);
    setWebhookError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* Navigation Bar */}
      <Navbar
        onReset={handleResetToForm}
        showReset={isSubmitted || showDashboard}
        onOpenHistory={() => setHistoryOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 flex flex-col justify-center">
        {showDashboard && analysisResult ? (
          /* Full AI Results Dashboard (rendered when explicitly requested) */
          <Dashboard
            data={analysisResult}
            onReset={handleResetToForm}
            onLoadSample={handleDemoPreview}
          />
        ) : isSubmitted && lastSubmission ? (
          /* Submission Confirmation Screen (Default view after upload) */
          <SubmissionSuccess
            candidateName={lastSubmission.candidateName}
            resumeFileName={lastSubmission.resumeFile.name}
            onReset={handleResetToForm}
            onPreviewDashboard={
              analysisResult
                ? () => {
                    setShowDashboard(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                : handleDemoPreview
            }
          />
        ) : (
          /* Page 1: Upload Form */
          <AnalysisForm
            onSubmit={handleFormSubmit}
            isLoading={isSubmitting}
          />
        )}
      </main>

      {/* History Modal */}
      <HistoryModal
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        reports={savedReports}
        onSelectReport={handleSelectHistoryReport}
        onDeleteReport={handleDeleteHistory}
        onClearAll={handleClearHistory}
      />

      {/* Loading & Error Dialog */}
      {(isSubmitting || webhookError) && (
        <LoadingScreen
          error={webhookError}
          onRetry={handleRetry}
          onCancel={handleCancelLoading}
          onDemoPreview={handleDemoPreview}
        />
      )}

      {/* Clean Footer */}
      <footer className="py-6 text-center text-xs text-slate-400 border-t border-slate-200 bg-white">
        <p>© 2026 CareerFit AI • Intelligent Resume Analyzer & Career Assistant</p>
      </footer>
    </div>
  );
};

export default App;
