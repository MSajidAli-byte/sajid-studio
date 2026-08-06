import React from "react";
import { motion } from "motion/react";
import { Cpu, ShieldCheck, Database, Eye, Terminal, Sparkles, CheckCircle2 } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export const About: React.FC = () => {
  const pillars = [
    {
      title: "Generative AI & Production RAG",
      icon: Database,
      desc: "Designing high-throughput Retrieval-Augmented Generation architectures with FAISS vector indexing, HuggingFace embeddings, JWT auth, and sub-second token streaming.",
    },
    {
      title: "Agentic AI & Browser Automation",
      icon: Terminal,
      desc: "Building autonomous multi-agent orchestration frameworks (Playwright, Selenium, Twilio) for complex real-world workflows, Embassy slot snipers, and automated form processing.",
    },
    {
      title: "Regulated Security & AI Auditing",
      icon: ShieldCheck,
      desc: "Senior Architect background across 15+ government systems. Led LLM-based vulnerability pattern recognition cutting manual analysis by 40% and designed Hardware RNG systems.",
    },
    {
      title: "Computer Vision & Edge Hardware",
      icon: Eye,
      desc: "Developing native Android 12 USB UVC camera vision applications with OpenCV camera calibration, geometric measurement, and real-time gaze proctoring.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>EXECUTIVE SUMMARY & ARCHITECTURAL PILLARS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Architecting <span className="text-cyan-400">Intelligent Systems</span> For High-Stakes Environments
          </h2>
        </div>

        {/* Bio Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-7 space-y-6 text-slate-300 text-base leading-relaxed bg-slate-900/60 p-6 sm:p-8 rounded-2xl border border-slate-800/80 shadow-2xl backdrop-blur-sm">
            <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-cyan-400 first-letter:mr-2">
              {PERSONAL_INFO.summary}
            </p>
            <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 gap-4 text-xs font-mono text-cyan-300">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Published IEEE & Springer Author</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>ISO 27001 Certified Lead Auditor</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>MSc Electrical Eng (ML) UET</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>micro1 AI Specialist</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/40 p-6 sm:p-8 rounded-2xl border border-cyan-500/30 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Cpu className="w-32 h-32 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>Core Specialization Matrix</span>
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start space-x-3">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span><strong>RAG Architectures:</strong> Hybrid search, FAISS, Milvus, HuggingFace embeddings.</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span><strong>Agentic Frameworks:</strong> Multi-agent coordination, tool calling, Playwright/Selenium snipers.</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span><strong>MLOps & Cloud:</strong> Docker containerization, DRF / FastAPI microservices, CI/CD pipelines.</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span><strong>Security Automation:</strong> LLM audit agents, HRNG hardware entropy, ISO compliance.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 group hover:-translate-y-1 shadow-xl"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
