<div align="center">

# CareerFit AI — Intelligent Resume Analyzer

**An AI-powered career intelligence platform that analyzes PDF resumes against job descriptions using automated n8n workflows and an interactive evaluation dashboard.**

<p>
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=for-the-badge&logo=tailwind-css&logoColor=38BDF8" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-8-1E1B4B?style=for-the-badge&logo=vite&logoColor=A855F7" alt="Vite" />
  <img src="https://img.shields.io/badge/n8n-Automation-EA4B71?style=for-the-badge&logo=n8n&logoColor=white" alt="n8n" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="MIT License" />
</p>

[Overview](#-overview) • [Key Features](#-key-features) • [How It Works](#-how-it-works) • [Screenshots](#-user-dashboard--result-output) • [Quickstart](#-quickstart)

</div>

---

## 📌 Overview

**CareerFit AI** simplifies candidate resume screening and career optimization. Users enter their **Full Name**, upload their **Resume (PDF)**, and paste a **Target Job Description**. The app extracts readable text directly in the browser, sends the payload to an **n8n AI workflow**, and delivers structured, actionable feedback.

It supports two seamless workflows:
- **Agent Intake Mode:** Immediately confirms submission and forwards candidate details to your autonomous n8n AI agent for downstream tasks.
- **Interactive Evaluation Mode:** Displays a full candidate dashboard with match scores, keyword gaps, side-by-side resume edits, and a 30-day learning roadmap.

---

## ✨ Key Features

- **Simple 3-Field Upload Portal:** Distraction-free intake for candidate name, PDF resume (up to 10 MB), and job description text.
- **In-Browser PDF Text Extraction:** Extracts clean text client-side using `pdfjs-dist` before sending both the PDF file and text to n8n.
- **7-Metric Match Scoring:** Evaluates ATS Compatibility, Overall Job Match, Keywords, Technical Skills, Experience, Education, and Project Relevance.
- **Interactive Resume Editor:** Compare original vs. AI-suggested bullet points side by side, accept or reject edits, and export the updated resume.
- **30-Day Learning Roadmap & PDF Export:** Prioritized skill recommendations and one-click downloadable multi-page PDF reports.

---

## 🔄 How It Works

```mermaid
flowchart LR
    A["1. Upload Portal<br/>(Name + PDF Resume + JD)"] --> B["2. In-Browser PDF Parser<br/>(pdfjs-dist)"]
    B --> C["3. n8n Webhook<br/>(POST Multipart FormData)"]
    C --> D["4. AI Model Analysis<br/>(ATS + Match + Edits)"]
    D --> E{"5. Output Mode"}
    E -->|Agent Workflow| F["✅ Submission Confirmed<br/>(Forwarded to AI Agent)"]
    E -->|Full Report| G["📊 User Dashboard<br/>(Scores & Resume Editor)"]
```

---

## 🖥️ User Dashboard & Result Output

### 1. Candidate Upload Portal (Page 1)
Clean, responsive intake form accepting candidate name, PDF resume, and job description:

<div align="center">
  <img src="docs/screenshots/upload-portal.png" alt="Candidate Upload Portal" width="90%" />
</div>

### 2. User Dashboard — Overview & Match Scores
Comprehensive evaluation displaying the ATS compatibility gauge, 7 weighted match metrics, and keyword breakdown:

<div align="center">
  <img src="docs/screenshots/user-dashboard.png" alt="User Dashboard Overview" width="90%" />
</div>

### 3. Result Output — Interactive Resume Editor
Side-by-side comparison of original vs. AI-improved sentences with Accept/Reject controls and instant export:

<div align="center">
  <img src="docs/screenshots/result-output.png" alt="Interactive Resume Editor" width="90%" />
</div>

---

## 🚀 Quickstart

### Prerequisites
- **Node.js** v18 or higher
- **npm** v9 or higher

### Setup & Run
```bash
# 1. Clone the repository
git clone https://github.com/VamshiKrishnaSiribommala/Resume_analyzer.git
cd Resume_analyzer

# 2. Install dependencies
npm install

# 3. Configure your n8n webhook URL
cp .env.example .env
# Edit .env and set: VITE_N8N_WEBHOOK_URL=https://YOUR_N8N_DOMAIN/webhook/YOUR_WEBHOOK_PATH

# 4. Start the development server
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Build & Test
```bash
npm run test    # Run automated acceptance tests
npm run build   # Build optimized production bundle
```

---

## ⚙️ n8n Webhook Setup

1. **HTTP Method:** Set your n8n Webhook node to **`POST`**.
2. **Response Mode:** Use **`Using 'Respond to Webhook' Node`** (or **`When Last Node Finishes`** for async agent workflows).
3. **PDF Extraction:** Use n8n's **`Extract From PDF`** node and ensure test data is **unpinned** on the Webhook node.
4. **CORS:** Enable `Access-Control-Allow-Origin: *` in response headers for browser requests.

---

## 📁 Project Structure

```text
Resume_analyzer/
├── docs/screenshots/          # README UI & dashboard screenshots
├── public/                    # Static icons and favicon
├── src/
│   ├── components/            # Upload form, dashboard, editor, and roadmap UI
│   ├── services/              # n8n webhook client & localStorage history
│   ├── tests/                 # Acceptance & live webhook test scripts
│   ├── types/                 # TypeScript interfaces
│   ├── utils/                 # File validation, PDF extraction & PDF export
│   ├── App.tsx                # Main application router & state
│   └── main.tsx               # React entry point
├── .env.example               # Environment variable template
├── LICENSE                    # MIT License
├── package.json
└── vite.config.ts
```

---

## 📄 License

© 2026 **Vamshi Krishna Siribommala**. Released under the [MIT License](LICENSE).
