<div align="center">

# 🚀 CareerFit AI — Intelligent Resume Analyzer & AI Agent Portal

**An AI-powered full-stack career intelligence platform combining a clean PDF Resume Upload Portal, automated n8n LLM orchestration, and an interactive User Evaluation Dashboard.**

<p>
  <img src="https://img.shields.io/badge/React-19.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=for-the-badge&logo=tailwind-css&logoColor=38BDF8" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-8.x-1E1B4B?style=for-the-badge&logo=vite&logoColor=A855F7" alt="Vite" />
  <img src="https://img.shields.io/badge/n8n-AI_Workflow-EA4B71?style=for-the-badge&logo=n8n&logoColor=white" alt="n8n" />
</p>

<p>
  <img src="https://img.shields.io/badge/Resume_Format-PDF_Only-10B981?style=flat-square" alt="PDF Only" />
  <img src="https://img.shields.io/badge/Tests-10%2F10_Passing-059669?style=flat-square" alt="Tests Passing" />
  <img src="https://img.shields.io/github/last-commit/VamshiKrishnaSiribommala/Resume_analyzer?style=flat-square&color=3B82F6" alt="Last Commit" />
  <img src="https://img.shields.io/github/repo-size/VamshiKrishnaSiribommala/Resume_analyzer?style=flat-square&color=6366F1" alt="Repo Size" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square" alt="MIT License" />
</p>

[Overview](#-overview) • [Architecture](#-system-architecture--n8n-pipeline) • [Dashboard & Output](#-application-screens-user-dashboard--result-output) • [Quickstart](#-quickstart) • [Project Structure](#-project-structure)

</div>

---

## 📌 Overview

**CareerFit AI** streamlines candidate intake and automated AI resume evaluation. Users enter their **Full Name**, upload their **Resume (PDF only)**, and paste the **Target Job Description**. The frontend extracts clean, human-readable text in-browser (`pdfjs-dist`), packages both the PDF binary and extracted text into a `multipart/form-data` payload, and dispatches it to an **n8n AI Agent Workflow**.

Depending on your workflow configuration, CareerFit AI supports:
- **Agent Intake Mode (Default):** Clean confirmation screen confirming details have been forwarded to your autonomous n8n agent for downstream processing.
- **Interactive User Dashboard Mode:** Full evaluation dashboard with 7 weighted match scores, ATS compatibility gauge, live side-by-side resume editor, 30-day learning roadmap, local history, and multi-page PDF report export.

---

## 🔄 System Architecture & n8n Pipeline

```mermaid
flowchart LR
    A["👤 Page 1: Upload Portal<br/>(Name + PDF Resume + JD)"] --> B["⚙️ In-Browser PDF Extractor<br/>(pdfjs-dist)"]
    B --> C["📡 Multipart POST<br/>(PDF Binary + Extracted Text)"]
    C --> D["🔗 n8n Webhook Trigger<br/>(POST /webhook/...)"]
    D --> E["📄 Extract From PDF"]
    E --> F["🧠 AI Model Analysis<br/>(ATS + Match + Corrections)"]
    F --> G["🧩 JSON Parser &<br/>Respond to Webhook"]
    G --> H{"Execution Mode"}
    H -->|Agent Intake| I["✅ Submission Confirmation<br/>(Forwarded to Agent)"]
    H -->|Full Evaluation| J["📊 Interactive User Dashboard<br/>(Scores & Resume Editor)"]
```

---

## 🖥️ Application Screens, User Dashboard & Result Output

### 1. Page 1 — Candidate Upload Portal (PDF Only)
A focused 3-field intake form with real-time validation and clean drag-and-drop **PDF** upload:

<div align="center">
  <img src="docs/screenshots/upload-portal.png" alt="Page 1 - Candidate Upload Portal" width="90%" />
</div>

### 2. Sample User Dashboard — Overview & 7-Metric Scores
Full candidate evaluation featuring circular ATS compatibility gauge, weighted job match scores, keyword comparison (Matched / Missing / Partial), and section-by-section audit:

<div align="center">
  <img src="docs/screenshots/user-dashboard.png" alt="User Dashboard - Overview and Scores" width="90%" />
</div>

### 3. Sample Result Output — Interactive Resume Editor
Side-by-side comparison of original vs. AI-suggested resume revisions with Accept/Reject controls, live preview, clipboard copy, and `.txt` / `.pdf` export:

<div align="center">
  <img src="docs/screenshots/result-output.png" alt="Result Output - Interactive Resume Editor" width="90%" />
</div>

---

## 🚀 Quickstart

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v22.14.0)
- **npm** v9+

### 2. Installation
```bash
git clone https://github.com/VamshiKrishnaSiribommala/Resume_analyzer.git
cd Resume_analyzer
npm install
```

### 3. Environment Configuration
Copy `.env.example` to `.env` and configure your n8n webhook URL:
```bash
cp .env.example .env
```
```env
VITE_N8N_WEBHOOK_URL=https://YOUR_N8N_DOMAIN/webhook/YOUR_WEBHOOK_PATH
```

### 4. Run Locally
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 5. Build for Production
```bash
npm run build
npm run preview
```

---

## ⚙️ n8n Workflow Configuration Checklist

To connect seamlessly with your n8n instance:
1. **Webhook Node:** Set HTTP Method to **`POST`** and Respond mode to **`Using 'Respond to Webhook' Node`** (or `When Last Node Finishes` for async intake).
2. **Binary Property:** The frontend sends `resume`, `data`, and `file` binary fields along with clean `resume_text` and `job_description_text` body fields.
3. **PDF Extraction:** Upload **PDF** resumes for n8n's `Extract From PDF` node and ensure test data is **unpinned** on the Webhook node.
4. **CORS Headers:** Enable CORS (`Access-Control-Allow-Origin: *`) on the Webhook / Respond to Webhook node for browser requests.

---

## 📁 Project Structure

```text
Resume_analyzer/
├── docs/
│   └── screenshots/
│       ├── upload-portal.png         # Page 1 PDF Upload Portal screenshot
│       ├── user-dashboard.png        # User Dashboard screenshot
│       └── result-output.png         # Interactive Resume Editor screenshot
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── AnalysisForm.tsx            # 3-field candidate upload portal (Page 1)
│   │   ├── Dashboard.tsx               # 3-tab interactive evaluation dashboard
│   │   ├── HistoryModal.tsx            # Saved evaluation reports modal
│   │   ├── JobDescriptionUpload.tsx    # Text-first JD input
│   │   ├── LearningRoadmapView.tsx     # 30-day prioritized upskilling roadmap
│   │   ├── LoadingScreen.tsx           # Multi-stage progress & diagnostics modal
│   │   ├── NameInput.tsx               # Validated candidate name input
│   │   ├── Navbar.tsx                  # Sticky navigation with history & reset
│   │   ├── ProjectImprovementsView.tsx # Project enhancement recommendations
│   │   ├── ResumeCorrectionsEditor.tsx # Interactive Accept/Reject diff editor
│   │   ├── ResumeUpload.tsx            # Drag-and-drop PDF uploader
│   │   ├── ScoreCard.tsx               # Circular SVG ATS score gauge
│   │   ├── ScoreDashboard.tsx          # 7-metric weighted breakdown
│   │   ├── SectionAnalysisView.tsx     # Section-by-section resume audit
│   │   └── SubmissionSuccess.tsx       # Agent intake confirmation screen
│   ├── services/
│   │   ├── historyStorage.ts           # localStorage persistence layer
│   │   └── webhookService.ts           # Multipart POST, timeout & resilient JSON parser
│   ├── tests/
│   │   ├── testRealPDF.ts              # Live n8n end-to-end PDF verification
│   │   └── testRunner.ts               # Automated acceptance test suite
│   ├── types/
│   │   └── analysis.ts                 # TypeScript interfaces for AI output
│   ├── utils/
│   │   ├── fileValidation.ts           # Extension, MIME & 10 MB size checks
│   │   ├── pdfGenerator.ts             # Multi-page branded jsPDF exporter
│   │   └── resumeTextExtractor.ts      # In-browser PDF text parser
│   ├── App.tsx                         # Top-level state & view coordinator
│   ├── index.css                       # Tailwind v4 styles & print rules
│   └── main.tsx                        # React 19 entry point
├── .env.example                        # Environment variable template
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---