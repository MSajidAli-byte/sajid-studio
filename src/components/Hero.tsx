import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Bot, ArrowRight, ShieldCheck, Sparkles, BookOpen, FileText, Terminal, Cpu, Award } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { MaskedNameHeading } from "./MaskedNameHeading";

interface HeroProps {
  onOpenAiTwin: () => void;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAiTwin, onOpenResume }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Framer Motion Parallax Scroll Transforms
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Layer 1: Background grid & ambient glow moves slowly (0% to 35%)
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  // Layer 2: Main hero text & actions moves normally (0% to 15%)
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  // Layer 3: Floating metrics cards move faster (-10% to 40%)
  const floatingCardsY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  // Opacity fade as user scrolls past
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-950 text-slate-100"
    >
      {/* PARALLAX LAYER 1: Ambient Background & Glow Grid */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        {/* Glowing Orb Blurs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-[130px] pointer-events-none" />

        {/* Tactical Radiant Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />
      </motion.div>

      {/* PARALLAX LAYER 2: Foreground Main Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Top Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-wide mb-6 shadow-xl shadow-cyan-500/5 backdrop-blur-md"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
          </span>
          <span>10+ Years Exp · Regulated AI Architecture & RAG Pipelines</span>
        </motion.div>

        {/* Main Name Heading with Interactive Hover Cyber Mask Effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-4"
        >
          <MaskedNameHeading firstName="M SAJID" lastName="ALI" />
        </motion.div>

        {/* Subtitle / Designation */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-2xl font-semibold text-slate-300 mb-6 max-w-3xl mx-auto tracking-wide"
        >
          Senior AI/ML Engineer <span className="text-cyan-400">|</span> Generative AI & LLM Specialist <span className="text-cyan-400">|</span> AI Architect
        </motion.p>

        {/* Punchy Pitch Statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-base sm:text-xl text-cyan-200/90 font-medium max-w-2xl mx-auto mb-10 leading-relaxed bg-cyan-950/20 border border-cyan-500/20 p-4 rounded-2xl backdrop-blur-sm shadow-inner"
        >
          "{PERSONAL_INFO.tagline}"
        </motion.p>

        {/* CTA Buttons Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-16"
        >
          <a
            href="#projects"
            id="hero-view-projects-btn"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm flex items-center space-x-2 shadow-lg shadow-cyan-500/25 transition-all duration-200 transform hover:-translate-y-0.5"
          >
            <span>Explore Featured Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#slr-research"
            id="hero-view-slr-btn"
            className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/30 text-cyan-300 font-semibold text-sm flex items-center space-x-2 transition-all duration-200 transform hover:-translate-y-0.5"
          >
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span>SLR Research Pipeline</span>
          </a>

          <button
            onClick={onOpenAiTwin}
            id="hero-ask-ai-btn"
            className="px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-indigo-500/40 text-indigo-300 font-semibold text-sm flex items-center space-x-2 transition-all duration-200 transform hover:-translate-y-0.5 shadow-md shadow-indigo-500/10"
          >
            <Bot className="w-4 h-4 text-indigo-400" />
            <span>Ask AI Twin</span>
          </button>

          <button
            onClick={onOpenResume}
            id="hero-resume-btn"
            className="px-5 py-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-700 text-slate-300 text-sm font-medium flex items-center space-x-2 transition-colors"
          >
            <FileText className="w-4 h-4 text-slate-400" />
            <span>Download CV</span>
          </button>
        </motion.div>

        {/* PARALLAX LAYER 3: Floating Key Metrics Cards */}
        <motion.div
          style={{ y: floatingCardsY }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto text-left"
        >
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-md hover:border-cyan-500/40 transition-all group shadow-xl">
            <div className="flex items-center justify-between text-cyan-400 mb-1">
              <span className="text-2xl sm:text-3xl font-black font-mono">10+ Yrs</span>
              <Cpu className="w-5 h-5 text-cyan-500/60 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-xs font-semibold text-slate-200">Total Engineering</div>
            <div className="text-[11px] text-slate-400">5+ Yrs AI/ML Dedicated</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-md hover:border-cyan-500/40 transition-all group shadow-xl">
            <div className="flex items-center justify-between text-cyan-400 mb-1">
              <span className="text-2xl sm:text-3xl font-black font-mono">40%</span>
              <ShieldCheck className="w-5 h-5 text-cyan-500/60 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-xs font-semibold text-slate-200">Security Cut</div>
            <div className="text-[11px] text-slate-400">LLM Audit Automation</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-md hover:border-cyan-500/40 transition-all group shadow-xl">
            <div className="flex items-center justify-between text-cyan-400 mb-1">
              <span className="text-2xl sm:text-3xl font-black font-mono">3,033</span>
              <Terminal className="w-5 h-5 text-cyan-500/60 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-xs font-semibold text-slate-200">SLR Corpus Papers</div>
            <div className="text-[11px] text-slate-400">Agentic AI in Ed</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-md hover:border-cyan-500/40 transition-all group shadow-xl">
            <div className="flex items-center justify-between text-cyan-400 mb-1">
              <span className="text-2xl sm:text-3xl font-black font-mono">50+</span>
              <Award className="w-5 h-5 text-cyan-500/60 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-xs font-semibold text-slate-200">Winning AI Proposals</div>
            <div className="text-[11px] text-slate-400">RAG & Enterprise Tech</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
