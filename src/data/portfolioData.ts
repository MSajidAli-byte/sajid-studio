import {
  ExperienceItem,
  ProjectItem,
  ResearchPaper,
  SlrStage,
  SlrScoreDistribution,
  Certification,
  Education,
  SkillCategory,
} from "../types";

export const PERSONAL_INFO = {
  name: "M SAJID ALI",
  title: "Senior AI/ML Engineer | Generative AI & LLM Specialist | AI Architect",
  tagline: "I build production RAG and agentic systems for regulated environments.",
  location: "Islamabad / Remote",
  email: "g.aliali208@gmail.com",
  github: "https://github.com/MSajidAli-byte",
  linkedin: "https://linkedin.com/in/m-sajid-ali",
  summary:
    "Senior AI/ML Engineer with ~10 years of total experience (2015–2026), including 5+ years of dedicated AI/ML engineering, designing and deploying enterprise-scale intelligent systems. Specialized in Generative AI, Large Language Models (LLMs), RAG architectures, Agentic AI, and MLOps. Proven track record of leading AI transformation initiatives – from security automation to HR tech AI platforms – and deploying production-grade solutions using Python, TensorFlow, PyTorch, Docker, and cloud AI services. Strong cross-functional leadership: directed R&D teams, mentored engineers, and delivered AI technical proposals that generated revenue. Published researcher in machine learning with IEEE/Springer.",
};

export const KEY_STATS = [
  { label: "Total Experience", value: "10+ Yrs", subtext: "2015 - 2026" },
  { label: "Dedicated AI/ML", value: "5+ Yrs", subtext: "RAG & Agentic Systems" },
  { label: "AI Proposals Authored", value: "50+", subtext: "Revenue Generating" },
  { label: "SLR Corpus Screened", value: "3,033", subtext: "Agentic AI in Education" },
  { label: "Published Research", value: "2 Papers", subtext: "IEEE & Springer" },
  { label: "Security Efficiency", value: "+40%", subtext: "Manual Time Reduced" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "dcs",
    role: "Senior AI/ML Engineer & Security Architect",
    company: "Department of Communications Security (DCS)",
    period: "Dec 2015 – Present",
    location: "Government / Regulated Domain",
    highlightMetric: "40% Cut in Security Assessment Time",
    bullets: [
      "Led AI transformation initiatives, deploying production-grade LLM-based automation tools for security assessment that cut manual analysis time by 40%.",
      "Architected AI-driven compliance and audit systems across 15+ government systems, integrating ML for vulnerability pattern recognition.",
      "Designed a True Hardware Random Number Generator (HRNG) using Raspberry Pi/Arduino, reducing entropy vulnerabilities by 40%.",
      "Directed cross-functional R&D teams (5+ engineers), delivering 3 innovative security solutions.",
    ],
    skills: ["Generative AI", "LLM Security", "Python", "Raspberry Pi", "ML Automation", "IT Audit", "ISO 27001"],
  },
  {
    id: "nexus",
    role: "AI Engineer – Agentic Systems (Contract)",
    company: "Innovation Nexus",
    period: "Dec 2025 – Present",
    highlightMetric: "Automated Appointment Scheduling",
    bullets: [
      "Built an AI Agent + Browser Extension for automated Italy Embassy visa scheduling (Visit/Business/Study).",
      "Implemented intelligent form-filling, ReCAPTCHA bypass strategies, and multi-channel real-time alerts (WhatsApp/SMS/Email) using Python, Selenium, Playwright, and Twilio API.",
    ],
    skills: ["Agentic AI", "Playwright", "Selenium", "Twilio API", "ReCAPTCHA Bypass", "Python"],
  },
  {
    id: "redstone",
    role: "Computer Vision Developer (Contract)",
    company: "Redstone Catalyst",
    period: "Dec 2025 – Feb 2026",
    highlightMetric: "Sub-millimeter Hardware Vision Calibration",
    bullets: [
      "Engineered a native Android 12 application for high-precision offline geometric measurement.",
      "Integrated USB UVC camera support on tablets with OpenCV algorithms for camera calibration and shape detection (circles/rectangles).",
    ],
    skills: ["Android SDK", "Java", "OpenCV", "UVC Camera", "Computer Vision", "Hardware Integration"],
  },
  {
    id: "pea",
    role: "AI Solutions Architect – Technical Proposals",
    company: "Performance and Evaluation Advisors (PEA)",
    period: "May 2024 – Dec 2024",
    highlightMetric: "50+ Winning Proposals & 30% Time Savings",
    bullets: [
      "Authored 50+ winning AI technical proposals for international projects using LLM and RAG expertise, generating significant revenue.",
      "Reduced proposal preparation time by 30% using AI-driven methodologies and reusable content libraries.",
    ],
    skills: ["RAG Architecture", "LLM Solutions", "Technical Proposals", "Prompt Engineering", "System Architecture"],
  },
  {
    id: "terabit",
    role: "ML Engineer Intern",
    company: "Terabit Solutions",
    period: "Mar 2024 – Jun 2024",
    highlightMetric: "+15% Forecasting Accuracy",
    bullets: [
      "Built time series forecasting model (Facebook Prophet) for 5-year temperature trends – data preprocessing pipeline improved accuracy by 15%.",
    ],
    skills: ["Facebook Prophet", "Time Series", "Pandas", "NumPy", "Data Preprocessing"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "exam-flow",
    title: "Exam-Flow",
    subtitle: "AI-Powered Video Grading & Proctoring",
    description: "Multimodal assessment microservices with automated reasoned scoring and real-time proctoring.",
    category: "GenAI/LLM",
    bullets: [
      "Dockerized microservices for multimodal assessment (Python, Django, Docker, MLOps).",
      "Integrated Gemini 2.0 / 3.6 Flash for reasoned scoring with zero-tolerance plagiarism cap (20/100).",
      "Built FastAPI backend + Streamlit dashboard for video uploads, admin review, and automated PDF report export.",
      "Implemented OpenCV gaze and face detection for real-time behavioral proctoring.",
      "Delivered production deployment to a Canadian client.",
    ],
    techStack: ["Python", "Django", "FastAPI", "Gemini Flash", "OpenCV", "Docker", "Streamlit"],
  },
  {
    id: "ats-resume-checker",
    title: "ATS Resume Checker",
    subtitle: "AI-Powered Resume Analysis & Skill Matching Tool",
    description: "Full-stack enterprise application utilizing LLaMA-8B & Groq for deep resume-to-JD compatibility evaluation.",
    category: "GenAI/LLM",
    hasInteractiveDemo: true,
    bullets: [
      "Full-stack LLM application with Django REST Framework, Streamlit, Groq API, LLaMA-8B, Docker.",
      "End-to-end enterprise-ready resume-JD compatibility analyzer using LLMs.",
      "REST APIs + interactive Streamlit frontend; PDF text extraction, skill categorization, match scoring.",
      "Containerized with Docker for seamless cloud deployment.",
    ],
    techStack: ["Django REST", "Streamlit", "Groq API", "LLaMA-8B", "Docker", "Python"],
  },
  {
    id: "rag-document-qa",
    title: "Enterprise RAG Document QA",
    subtitle: "Production-Grade Semantic Knowledge Management",
    description: "High-throughput RAG system with FAISS semantic indexing, JWT auth, and real-time streaming.",
    category: "RAG & Search",
    hasInteractiveDemo: true,
    bullets: [
      "Production-grade system for document question-answering using RAG architecture.",
      "Real-time token streaming, JWT auth, async processing – designed for enterprise knowledge management.",
      "Leveraged HuggingFace vector embeddings and FAISS for sub-100ms vector retrieval over large corpora.",
    ],
    techStack: ["FastAPI", "FAISS", "HuggingFace Embeddings", "Groq API", "Streamlit", "Python"],
  },
  {
    id: "qatar-visa-bot",
    title: "Qatar Visa Bot",
    subtitle: "Automated Appointment Monitoring & Sniper System",
    description: "Ultra-fast Playwright monitoring bot with live SocketIO dashboard and multi-channel alerts.",
    category: "Agentic Bot",
    bullets: [
      "Built a Playwright-based bot that continuously monitors Qatar Visa Centre slots (Islamabad/Karachi).",
      "Added real-time dashboard (Flask, SocketIO) with live logs, screenshots, and one-click start/stop controls.",
      "Implemented 'Ultra Sniper' mode – direct canvas extraction, session keep-alive, Friday surge mode.",
      "Integrated Discord & Telegram alerts with available date lists.",
    ],
    techStack: ["Playwright", "Python", "Flask", "SocketIO", "Telegram API", "Discord Webhooks"],
  },
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "paper-ieee",
    title: "Comparison of Feature Selection Methods in Text Classification on Highly Skewed Datasets",
    publisher: "IEEE Xplore",
    url: "https://ieeexplore.ieee.org/abstract/document/8277634/",
    year: "2018",
    abstract:
      "Analyzed local and global feature selection techniques across severely imbalanced text corpora. Established empirical performance bounds for CHI-square, Information Gain, and Mutual Information metrics, demonstrating optimization pathways for sparse document representations.",
    citationsNote: "Published in IEEE International Conference Proceedings.",
  },
  {
    id: "paper-springer",
    title: "A Novel Inherent Distinguishing Feature Selector for Highly Skewed Text Document Classification",
    publisher: "Springer",
    url: "https://link.springer.com/article/10.1007/s13369-020-04763-5",
    year: "2020",
    abstract:
      "Proposed an innovative feature selection metric specifically designed to handle class skewness in text document classification. Outperformed traditional metrics by isolating inherently distinguishing tokens across highly imbalanced datasets.",
    citationsNote: "Published in Arabian Journal for Science and Engineering (Springer Nature).",
  },
];

// SLR (Systematic Literature Review) Data
export const SLR_METADATA = {
  title: "Agentic AI in Education: A Systematic Literature Review of Autonomous Orchestration, Multi-Agent Frameworks, and Pedagogical Implications",
  status: "Technical Pipeline 100% Complete – Entering Writing Phase",
  totalIdentified: 3033,
  uniqueCorpus: 1696,
  goldSetCount: 89,
  includedEmpiricalCount: 65,
  includedTaxonomyCount: 16,
};

export const SLR_PHASE1_STEPS: SlrStage[] = [
  { step: "1.1 Literature Search", method: "IEEE Xplore, Google Scholar, arXiv, ACM Digital Library", input: 'Query: "LLM" AND "Multi-Agent" AND "Education"', output: "3,033 records" },
  { step: "1.2 Deduplication", method: "DOI + title similarity matching algorithm", input: "Raw corpus", output: "1,696 unique records" },
  { step: "1.3 Metadata Enrichment", method: "Crossref, Semantic Scholar, OpenAlex APIs", input: "Records with missing abstracts", output: "Corpus_Final_Enriched.csv" },
  { step: "1.4 AI Relevance Scoring", method: "Google Gemini Flash (primary) + Gemini Lite (fallback)", input: "12 chunks of ~150 papers", output: "Score 1–10 per paper" },
  { step: "1.5 Consolidation", method: "merge_chunks.py processing pipeline", input: "12 scored chunks", output: "SLR_Final_Consolidated.csv" },
  { step: "1.6 Gold Set Extraction", method: "Threshold: Score = 10", input: "Consolidated file", output: "89 papers (High_Relevance_90.csv)" },
  { step: "1.7 Zotero Export", method: "csv_to_ris.py citation generator", input: "Gold Set", output: "High_Relevance_90.ris" },
  { step: "1.8 Abstract Pre-Screen", method: "Keyword scan for 26 empirical markers", input: "Gold Set abstracts", output: "59 empirical / 30 conceptual" },
  { step: "1.9 Reliability Validation", method: "Second reviewer (Gemma-3-27b-it) on n=50 sample", input: "Consolidated CSV", output: "100% agreement" },
];

export const SLR_SCORE_DISTRIBUTION: SlrScoreDistribution[] = [
  { score: 10, count: 89, description: "Gold Set (High Relevance) - Passed all criteria" },
  { score: 9, count: 35, description: "High relevance, minor empirical detail missing" },
  { score: 8, count: 18, description: "Relevant LLM/Agent paper, partial ed application" },
  { score: 7, count: 144, description: "Single-agent LLM in education without multi-agent" },
  { score: 6, count: 1135, description: "General AI/ML in education without LLM reasoning" },
  { score: 5, count: 18, description: "Tangential AI tools" },
  { score: 4, count: 4, description: "Out-of-scope domain" },
  { score: 3, count: 39, description: "Position papers / non-technical" },
  { score: 2, count: 70, description: "Irrelevant domain" },
  { score: 1, count: 143, description: "Corrupted / non-English metadata" },
];

export const SLR_PHASE2_STEPS: SlrStage[] = [
  { step: "2.1 PDF Section Extraction", method: "PyMuPDF + rapidfuzz (55% match threshold)", input: "89 Gold Set titles + PDFs", output: "Full_Text_Evidence_Matrix.csv" },
  { step: "2.2 Evidence Extraction", method: "gemini-3.1-flash-lite-preview", input: "Methodology + Results sections", output: "5 structured fields" },
  { step: "2.3 Full MMAT Quality Appraisal", method: "5 criteria LLM evaluation framework", input: "Evidence Final CSV", output: "MMAT Score 0–5" },
  { step: "2.4 Extraction Reliability", method: "Stratified sample (n=20)", input: "Orchestration_Logic categories", output: "100% agreement" },
];

export const SLR_FIELDS = [
  { name: "Orchestration_Logic", desc: "Agent coordination pattern (Sequential, Hierarchical, Peer-to-Peer, Dynamic)" },
  { name: "Empirical_Metrics", desc: "Hard performance numbers (ICC agreement, accuracy, latency, error rate)" },
  { name: "Reasoning_Penalty", desc: "Failure modes in multi-step agent reasoning chains" },
  { name: "Interaction_Workflow", desc: "Agent-human & agent-agent communication style" },
  { name: "Evidence_Citation", desc: "Exact section in paper where numerical data was validated" },
];

export const SLR_MMAT_SCORES = [
  { scoreRange: "4–5", category: "High Quality Empirical", count: 20, role: "Primary Evidence Matrix" },
  { scoreRange: "2–3", category: "Moderate Quality Empirical", count: 40, role: "Primary Evidence Matrix" },
  { scoreRange: "0–1", category: "Conceptual / Position", count: 16, role: "Taxonomy & Conceptual Framework Only" },
];

export const SLR_PRISMA_NUMBERS = [
  { stage: "Records Identified", count: "3,033" },
  { stage: "Duplicates Removed", count: "1,337" },
  { stage: "Records Screened", count: "1,696" },
  { stage: "Records Excluded (Score < 10)", count: "1,607" },
  { stage: "Reports Sought for Retrieval", count: "89" },
  { stage: "Reports Not Retrieved", count: "8" },
  { stage: "Full-Text Assessed", count: "81" },
  { stage: "Excluded (MMAT Score 0–1)", count: "16" },
  { stage: "Included Empirical Syntheses", count: "65" },
  { stage: "Included Taxonomy Syntheses", count: "16" },
];

export const SLR_KEY_FINDINGS = [
  {
    title: "0% Fairness Metrics Evaluation Gap",
    metric: "0%",
    text: "Zero percent of reviewed literature evaluated algorithmic fairness, bias mitigation, or long-term retention beyond immediate post-tests.",
  },
  {
    title: "High Human-Grading Agreement vs Latency Trade-off",
    metric: "ICC > 0.75",
    text: "Automated grading agents achieved excellent human agreement (ICC > 0.75), but multi-agent configurations added latency up to 4.5 minutes per run.",
  },
  {
    title: "Sequential Orchestration Dominance",
    metric: "84%",
    text: "84% of systems relied on simple sequential pipelines, leaving them vulnerable to cascading multi-step error propagation.",
  },
  {
    title: "Primary Deployment Bottlenecks",
    metric: "36%",
    text: "Scalability barriers (36%), small/synthetic samples (26%), latency (18%), and hallucinations (16%) constitute the main deployment hurdles.",
  },
];

export const SKILLS_MATRIX: SkillCategory[] = [
  {
    category: "Generative AI & LLMs",
    skills: ["LLM Integration (Groq, LLaMA, GPT, Gemini)", "RAG Pipelines", "Agentic AI & Tool Calling", "Prompt Engineering", "Semantic Search (FAISS)", "HuggingFace Embeddings", "Vector Databases"],
  },
  {
    category: "MLOps & Scalable Pipelines",
    skills: ["Docker & Containerization", "FastAPI & DRF API Routes", "CI/CD for ML", "Model Versioning", "Async Task Processing", "Microservices Architecture"],
  },
  {
    category: "ML & Data Science",
    skills: ["Python (Advanced)", "Pandas & NumPy", "Scikit-Learn", "TensorFlow & PyTorch", "Keras", "Facebook Prophet", "Time Series Forecasting", "Feature Selection", "Imbalanced Text Classification"],
  },
  {
    category: "Web, Mobile & Hardware",
    skills: ["Django & DRF", "Streamlit", "FastAPI", "React.js & Vue.js", "Android SDK & Java", "OpenCV", "USB UVC Cameras", "HTML5/CSS3/Tailwind"],
  },
  {
    category: "Databases & Security",
    skills: ["PostgreSQL & MySQL", "SQLite", "Airtable", "ISO 27001 Lead Auditor", "ISO 17025 Lead Assessor", "IT Security Audit", "Cryptographic Evaluation"],
  },
];

export const CERTIFICATIONS: Certification[] = [
  { title: "micro1 Certified AI Automation Specialist", issuer: "micro1", year: "2026" },
  { title: "Cisco Certified Network Associate (CCNA)", issuer: "SINA Institute", year: "2025" },
  { title: "ISO/IEC 17025 Lead Assessor", issuer: "EC Services", year: "2025" },
  { title: "ISO 27001 Lead Auditor", issuer: "National CERT, Govt of Pakistan", year: "2024", hours: "40 hrs" },
  { title: "IBM SkillsBuild: Python 101, Data Science & Visualization", issuer: "IBM", year: "2024" },
];

export const EDUCATION: Education[] = [
  {
    degree: "MSc Electrical Engineering (Machine Learning)",
    institution: "University of Engineering and Technology (UET) Lahore",
    details: "Specialized in Machine Learning and Feature Selection for High Skewed Datasets.",
    thesis: "Performance Analysis of Local and Global Feature Selection Methods for Text Document Classification",
    publishedIn: "Published in IEEE Xplore and Springer",
  },
  {
    degree: "BS Electronics Engineering",
    institution: "International Islamic University, Islamabad (IIUI)",
    details: "Graduated with High Honors (CGPA: 3.65 / 4.00). Focus on Embedded Hardware and Signal Processing.",
  },
];
