# M Sajid Ali — Senior AI/ML & Security Engineer Portfolio

An interactive, high-impact web application showcasing the 10+ years professional experience, peer-reviewed scientific publications, Systematic Literature Review (SLR) research pipeline, and enterprise AI projects of **M Sajid Ali**.

Built with **React 18**, **TypeScript**, **Tailwind CSS**, **Motion (Framer Motion)**, and an Express backend powered by **Gemini 3.6 Flash AI**.

---

## 📸 Visual Gallery & Interface Previews

### 1. Hero Interface & Radial Spotlight Cursor Mask
![Hero Interface & Radial Spotlight Cursor Mask](./src/assets/images/portfolio_hero_preview_1786046912893.jpg)
*Real-time radial cursor spotlight tracking across `M SAJID ALI` typography revealing the underlying cyber matrix texture and AI engineer portrait.*

### 2. PRISMA 2020 Literature Review (SLR) Flow Diagram
![PRISMA 2020 Literature Review Flow Diagram](./src/assets/images/prisma_flow_preview_1786046927050.jpg)
*Full PRISMA 2020 systematic flowchart tracking $n = 3,033$ initial database identification records through screening, eligibility, and $n = 69$ included empirical studies.*

### 3. Interactive AI Twin Chat Assistant
![Interactive AI Twin Chat Assistant](./src/assets/images/ai_twin_preview_1786046940201.jpg)
*Slide-over chatbot drawer powered by Gemini 3.6 Flash providing instant answers about Sajid's 10-year career, RAG architectures, and publications.*

---

## 🌟 Key Application Features

### 1. Radial Cursor Spotlight Masking Heading
- **Dynamic Mouse-Tracking Mask**: Hovering anywhere over the main heading (`M SAJID ALI`) triggers a radial spotlight lens that reveals Sajid's AI portrait and cyber matrix texture mapped directly onto the typography in real time.
- **Multi-layered Glow Effects**: Combines a dual-canvas mask with cyan glow accents following smooth mouse coordinates.

### 2. PRISMA 2020 Literature Review (SLR) Flow Diagram
- **Exact Box-and-Arrow Flowchart**: Visualizes the full PRISMA 2020 protocol for Agentic AI in Education (*Identification -> Screening -> Eligibility -> Inclusion*).
- **Interactive Metric Breakdown**: Tracks records from initial database identification ($n = 3,033$) down to duplicate filtering ($n = 1,337$), quality exclusions ($n = 1,607$), and final empirical synthesis ($n = 69$).
- **MMAT Quality Appraisal Matrix**: Categorizes high, moderate, and low methodological quality scores across included studies.

### 3. Embedded AI Twin Chatbot (Gemini 3.6 Flash)
- **Slide-over Drawer Interface**: Accessible from the main navigation header and footer.
- **Server-Side API Route**: Securely proxy calls to `@google/genai` (`/api/chat-ai-twin`) using `process.env.GEMINI_API_KEY` without exposing keys to the browser.
- **Domain-Specific Knowledge Base**: Pre-loaded with Sajid's career history, RAG architectures, security background at the Department of Communications Security, and publication metrics.

### 4. Enterprise Project Case Studies
- **Modal Deep-Dives**: Detailed architectural overlays for signature projects:
  - **Exam-Flow**: Multimodal video grading & real-time proctoring with Gemini 2.0 / 3.6 Flash & OpenCV.
  - **ATS Resume Checker**: Enterprise LLM resume matching engine built with Django, LLaMA-8B, and Streamlit.
  - **Embassy Visa Scheduling AI Bot**: Automated Italy embassy appointment booking with ReCAPTCHA bypass & Twilio alerts.
  - **Android CV Metering Application**: Offline geometric measurement app on tablet hardware using OpenCV.
  - **Hardware Random Number Generator (HRNG)**: Raspberry Pi / Arduino physical entropy source reducing randomness vulnerabilities by 40%.

### 5. Official Curriculum Vitae Viewer & PDF Generator
- **Sticky Navigation Header**: Always visible back button (`Back to Portfolio`), raw text copy tool, and 1-click print/PDF export styling.
- **Optimized Print Stylesheet**: Includes `@media print` rules for clean single/multi-page PDF generation without UI chrome.

### 6. Peer-Reviewed Research Publications
- Displays IEEE Xplore and Springer research papers on feature selection, imbalanced document classification, and distinguishing metric algorithms.

---

## 📊 Website Impact & User Engagement Views

| Performance & Engagement Metric | Target / Impact Standard | Implementation Detail |
| :--- | :--- | :--- |
| **Interactive Spotlight Engagement** | High Visual Retention | Real-time SVG radial mask on header text driven by cursor position |
| **SLR Literature Transparency** | Methodological Rigor | Full PRISMA 2020 flowchart with $n=3,033 \rightarrow n=69$ corpus tracking |
| **AI Assistant Responsiveness** | &lt; 1.2s First Token | Express proxy with Gemini 3.6 Flash model streaming response payload |
| **Mobile & Desktop Responsiveness** | 100% Adaptive Layout | Fluid Tailwind utility grids (`sm:`, `md:`, `lg:`, `xl:`) |
| **Recruiter Friction Reduction** | 1-Click PDF Export | Dedicated sticky top bar resume modal with print media overrides |
| **Security & Key Protection** | Zero API Key Leaks | Full-stack architecture; API keys isolated in Node.js server environment |

---

## 🛠 Tech Stack & Architecture

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Motion (`motion/react`), Lucide React Icons.
- **Backend**: Node.js Express server (`server.ts`).
- **AI Integration**: `@google/genai` TypeScript SDK using `gemini-3.6-flash`.
- **Styling**: Tailwind CSS with custom dark theme, cyan glow variables, and print stylesheets.

---

## 🚀 Local Development Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env` file or export the Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   The application will run at `http://localhost:3000`.

4. **Production Build & Execution**:
   ```bash
   npm run build
   npm start
   ```

---

© 2026 M Sajid Ali. All rights reserved.
