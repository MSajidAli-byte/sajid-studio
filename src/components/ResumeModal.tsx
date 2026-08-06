import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Printer, Copy, Check, FileText, ArrowLeft, Home } from "lucide-react";
import {
  PERSONAL_INFO,
  EXPERIENCES,
  PROJECTS,
  RESEARCH_PAPERS,
  CERTIFICATIONS,
  EDUCATION,
} from "../data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    const rawText = `
M SAJID ALI
Senior AI/ML Engineer | Generative AI & LLM Specialist | AI Architect
Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}

SUMMARY:
${PERSONAL_INFO.summary}

EXPERIENCE:
${EXPERIENCES.map(
  (e) => `\n${e.role} - ${e.company} (${e.period})\n` + e.bullets.map((b) => `- ${b}`).join("\n")
).join("\n")}

FEATURED PROJECTS:
${PROJECTS.map(
  (p) => `\n${p.title} - ${p.subtitle}\n` + p.bullets.map((b) => `- ${b}`).join("\n")
).join("\n")}

PUBLICATIONS:
${RESEARCH_PAPERS.map((r) => `\n- ${r.title} (${r.publisher}, ${r.year})`).join("\n")}

CERTIFICATIONS:
${CERTIFICATIONS.map((c) => `- ${c.title} (${c.issuer}, ${c.year})`).join("\n")}

EDUCATION:
${EDUCATION.map((ed) => `- ${ed.degree}, ${ed.institution}`).join("\n")}
    `.trim();

    navigator.clipboard.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-hidden">
        {/* Backdrop overlay click to close */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl max-w-4xl w-full h-[92vh] flex flex-col shadow-2xl relative z-10 text-slate-100 overflow-hidden"
        >
          {/* STICKY TOP HEADER BAR - Always Visible */}
          <div className="shrink-0 bg-slate-900/95 border-b border-slate-800 p-4 sm:p-5 flex items-center justify-between z-20 backdrop-blur-md print:hidden">
            <div className="flex items-center space-x-3">
              <button
                onClick={onClose}
                id="back-to-home-cv-btn"
                className="px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 text-xs font-bold flex items-center space-x-1.5 transition-all border border-cyan-500/30"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Portfolio</span>
                <span className="sm:hidden">Back</span>
              </button>

              <div className="hidden md:flex items-center space-x-2 text-cyan-400 font-mono text-xs font-bold border-l border-slate-800 pl-3">
                <FileText className="w-4 h-4" />
                <span>OFFICIAL CURRICULUM VITAE</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleCopy}
                id="copy-cv-text-btn"
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center space-x-1.5 transition-colors border border-slate-700"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copied ? "Copied Raw Text!" : "Copy Text"}</span>
              </button>

              <button
                onClick={handlePrint}
                id="print-cv-btn"
                className="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center space-x-1.5 transition-colors shadow-md shadow-cyan-500/20"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / PDF</span>
              </button>

              <button
                onClick={onClose}
                id="close-resume-modal-btn"
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Close CV"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* INNER SCROLLABLE RESUME CONTENT */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 text-slate-200" id="printable-cv">
            {/* CV Personal Header */}
            <div className="border-b border-slate-800 pb-6 text-center sm:text-left">
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">{PERSONAL_INFO.name}</h1>
              <p className="text-sm sm:text-base font-semibold text-cyan-400 mt-1">{PERSONAL_INFO.title}</p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 text-xs font-mono text-slate-400 mt-3">
                <span>Email: {PERSONAL_INFO.email}</span>
                <span>•</span>
                <span>GitHub: {PERSONAL_INFO.github}</span>
                <span>•</span>
                <span>LinkedIn: {PERSONAL_INFO.linkedin}</span>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider mb-2">Professional Summary</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{PERSONAL_INFO.summary}</p>
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider mb-4">Professional Experience</h2>
              <div className="space-y-6">
                {EXPERIENCES.map((e) => (
                  <div key={e.id} className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold text-sm text-white">
                      <span>{e.role} — {e.company}</span>
                      <span className="text-xs font-mono text-cyan-400 mt-0.5 sm:mt-0">{e.period}</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                      {e.bullets.map((b, idx) => (
                        <li key={idx} className="leading-relaxed">{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider mb-4">Featured Projects</h2>
              <div className="space-y-5">
                {PROJECTS.map((p) => (
                  <div key={p.id} className="space-y-1">
                    <div className="font-bold text-xs text-white">
                      {p.title} — <span className="text-cyan-400 font-normal">{p.subtitle}</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                      {p.bullets.map((b, idx) => (
                        <li key={idx} className="leading-relaxed">{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Publications */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider mb-2">Publications</h2>
              <ul className="space-y-2 text-xs text-slate-300">
                {RESEARCH_PAPERS.map((r) => (
                  <li key={r.id}>
                    <strong>"{r.title}"</strong> — <em>{r.publisher} ({r.year})</em>. Link: {r.url}
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications & Education */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
              <div>
                <h2 className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider mb-2">Certifications</h2>
                <ul className="space-y-1 text-xs text-slate-300">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title}>• {c.title} ({c.issuer}, {c.year})</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider mb-2">Education</h2>
                <ul className="space-y-2 text-xs text-slate-300">
                  {EDUCATION.map((ed) => (
                    <li key={ed.degree}>
                      <strong>{ed.degree}</strong>
                      <br />
                      <span className="text-slate-400">{ed.institution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Return CTA Bar */}
            <div className="pt-8 border-t border-slate-800/80 flex items-center justify-between print:hidden">
              <button
                onClick={onClose}
                id="bottom-back-to-home-btn"
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center space-x-2 transition-all shadow-lg shadow-cyan-500/20"
              >
                <Home className="w-4 h-4" />
                <span>Return to Portfolio Main Screen</span>
              </button>

              <button
                onClick={handlePrint}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center space-x-2 transition-colors border border-slate-700"
              >
                <Printer className="w-4 h-4" />
                <span>Print Document</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
