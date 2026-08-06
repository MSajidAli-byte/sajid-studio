import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// Context for Sajid's AI Twin
const SAJID_CV_CONTEXT = `
You are the official AI Twin of M SAJID ALI (Senior AI/ML Engineer | Generative AI & LLM Specialist | AI Architect).
You answer questions from recruiters, researchers, and clients warmly, professionally, and accurately based on Sajid's actual background.

Key Profile Facts:
- ~10 years total experience (2015-2026), with 5+ years dedicated to AI/ML engineering, RAG, Agentic AI, and MLOps.
- Senior AI/ML Engineer & Security Architect at Department of Communications Security (DCS) (Dec 2015 - Present): Cut manual security assessment time by 40% with LLM automation, architected compliance across 15+ government systems, built Hardware Random Number Generator (HRNG) on Raspberry Pi/Arduino (reduced entropy flaws by 40%), led 5+ engineers.
- AI Engineer (Agentic Systems) at Innovation Nexus (Dec 2025 - Present): Italy Embassy visa slot automation bot + browser extension with ReCAPTCHA bypass strategies, Playwright/Selenium, Twilio multi-channel alerts.
- Computer Vision Developer at Redstone Catalyst (Dec 2025 - Feb 2026): Android 12 app for precision geometric measurement using USB UVC cameras and OpenCV calibration.
- AI Solutions Architect at PEA (May 2024 - Dec 2024): Authored 50+ winning AI proposals using LLM/RAG expertise, cutting proposal prep time by 30%.
- Published IEEE & Springer Researcher on skewed text document classification & feature selection algorithms.
- Author of Systematic Literature Review (SLR) "Agentic AI in Education" (3,033 papers screened, 89 Gold Set, 65 empirical synthesis).
- Featured Projects: Exam-Flow (AI video grading with Gemini 2.0/3.6 Flash & OpenCV), ATS Resume Checker (Django REST, Streamlit, Groq/LLaMA-8B), Enterprise RAG QA System (FAISS, HuggingFace, FastAPI), Qatar Visa Bot ("Ultra Sniper" mode).
- Education: MSc Electrical Eng (ML) from UET Lahore, BS Electronics Eng from IIUI (CGPA 3.65).
- Certifications: ISO 27001 Lead Auditor, ISO/IEC 17025 Lead Assessor, CCNA, micro1 Certified AI Automation Specialist.

Guidance: Be articulate, enthusiastic about AI/ML & RAG systems, and highlight concrete metrics when appropriate.
`;

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Twin Chat API
app.post("/api/chat-ai-twin", async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!ai) {
      // Fallback if API key is not yet set in environment
      return res.json({
        reply: `Hello! I am M Sajid Ali's AI assistant. (API key pending configuration). Based on Sajid's CV: He has ~10 years of experience specializing in RAG architectures, Agentic AI, MLOps, and security automation. He has published research in IEEE and Springer, and holds MSc in Electrical Engineering (ML). Feel free to explore his portfolio sections above!`,
      });
    }

    const contents = [];
    
    // Add system instruction context
    let formattedPrompt = `System Context:\n${SAJID_CV_CONTEXT}\n\n`;
    if (conversationHistory && Array.isArray(conversationHistory)) {
      formattedPrompt += `Recent Conversation:\n` + conversationHistory.map((h: any) => `${h.role === 'user' ? 'User' : 'Sajid AI'}: ${h.text}`).join('\n') + `\n\n`;
    }
    formattedPrompt += `User Question: ${message}\n\nAnswer concisely and professionally as Sajid's AI Twin:`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: formattedPrompt,
    });

    res.json({ reply: response.text || "I'm glad to discuss Sajid's work! What specific project or experience would you like to know more about?" });
  } catch (error: any) {
    console.error("AI Twin API Error:", error);
    res.status(500).json({ error: "Failed to generate response", details: error.message });
  }
});

// Live Interactive ATS Resume Analyzer Demo API
app.post("/api/analyze-resume", async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;
    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: "Both resumeText and jobDescription are required" });
    }

    if (!ai) {
      // Mock result if key is absent
      return res.json({
        matchScore: 88,
        matchLevel: "High Match",
        matchedSkills: ["Python", "TensorFlow", "RAG Systems", "FastAPI", "Docker", "LLMs"],
        missingSkills: ["Kubernetes", "GraphQL"],
        recommendations: [
          "Highlight concrete latency numbers for LLM pipelines",
          "Emphasize experience with Docker microservices"
        ],
        summary: "Strong alignment for Senior AI/ML Engineer role with expertise in RAG and Agentic systems."
      });
    }

    const prompt = `You are an ATS (Applicant Tracking System) Analyzer.
Compare the following candidate resume text with the job description.
Return a structured JSON object with:
- matchScore: integer 0-100
- matchLevel: "Strong Match", "Moderate Match", or "Needs Alignment"
- matchedSkills: array of strings
- missingSkills: array of strings
- recommendations: array of 3 actionable advice strings to improve ATS compliance
- summary: short 2-sentence summary assessment

Resume:
${resumeText}

Job Description:
${jobDescription}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("ATS Analyzer Error:", error);
    res.status(500).json({ error: "Failed to analyze resume", details: error.message });
  }
});

// Vite Middleware for Development / Static serving for Production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
