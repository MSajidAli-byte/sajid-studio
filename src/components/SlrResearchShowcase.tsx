import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Database,
  Filter,
  CheckCircle,
  BarChart3,
  GitBranch,
  Layers,
  Award,
  Sparkles,
  Search,
  FileCheck,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import {
  SLR_METADATA,
  SLR_PHASE1_STEPS,
  SLR_SCORE_DISTRIBUTION,
  SLR_PHASE2_STEPS,
  SLR_FIELDS,
  SLR_MMAT_SCORES,
  SLR_PRISMA_NUMBERS,
  SLR_KEY_FINDINGS,
} from "../data/portfolioData";

export const SlrResearchShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"prisma" | "phase1" | "phase2" | "findings">("prisma");

  return (
    <section id="slr-research" className="py-20 bg-slate-900 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-950/90 border border-cyan-500/40 text-cyan-300 text-xs font-mono mb-3">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span>SYSTEMATIC LITERATURE REVIEW (SLR) PIPELINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Agentic AI in Education: <span className="text-cyan-400">Literature Review Pipeline</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-3xl mx-auto font-medium">
            "{SLR_METADATA.title}"
          </p>
          <div className="mt-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 inline-block px-3 py-1 rounded-full">
            Status: {SLR_METADATA.status}
          </div>
        </div>

        {/* Top Summary Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-center">
            <div className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono">
              {SLR_METADATA.totalIdentified.toLocaleString()}
            </div>
            <div className="text-xs font-semibold text-slate-300 mt-1">Identified Records</div>
            <div className="text-[11px] text-slate-400">IEEE, Scholar, arXiv, ACM</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-center">
            <div className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono">
              {SLR_METADATA.uniqueCorpus.toLocaleString()}
            </div>
            <div className="text-xs font-semibold text-slate-300 mt-1">Unique Corpus</div>
            <div className="text-[11px] text-slate-400">After DOI Deduplication</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-center">
            <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">
              {SLR_METADATA.goldSetCount}
            </div>
            <div className="text-xs font-semibold text-slate-300 mt-1">Gold Set Papers</div>
            <div className="text-[11px] text-slate-400">Score = 10 High Relevance</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-center">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
              {SLR_METADATA.includedEmpiricalCount}
            </div>
            <div className="text-xs font-semibold text-slate-300 mt-1">Included In Review</div>
            <div className="text-[11px] text-slate-400">65 Empirical + 16 Taxonomy</div>
          </div>
        </div>

        {/* Pipeline Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 border-b border-slate-800 pb-4">
          <button
            onClick={() => setActiveTab("prisma")}
            id="tab-prisma"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === "prisma"
                ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20"
                : "bg-slate-950 text-slate-300 border border-slate-800 hover:text-white"
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span>PRISMA 2020 Flow Diagram</span>
          </button>

          <button
            onClick={() => setActiveTab("phase1")}
            id="tab-phase1"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === "phase1"
                ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20"
                : "bg-slate-950 text-slate-300 border border-slate-800 hover:text-white"
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>Phase 1: Abstract Screening & Scores</span>
          </button>

          <button
            onClick={() => setActiveTab("phase2")}
            id="tab-phase2"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === "phase2"
                ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20"
                : "bg-slate-950 text-slate-300 border border-slate-800 hover:text-white"
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span>Phase 2: Evidence & MMAT Quality</span>
          </button>

          <button
            onClick={() => setActiveTab("findings")}
            id="tab-findings"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 ${
              activeTab === "findings"
                ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20"
                : "bg-slate-950 text-slate-300 border border-slate-800 hover:text-white"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Key Research Findings</span>
          </button>
        </div>

        {/* TAB CONTENTS */}
        <AnimatePresence mode="wait">
          {/* TAB 1: PRISMA FLOW DIAGRAM */}
          {activeTab === "prisma" && (
            <motion.div
              key="prisma"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                    <GitBranch className="w-5 h-5 text-cyan-400" />
                    <span>PRISMA 2020 Flow Diagram</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Systematic literature screening flow for Agentic AI in Education
                  </p>
                </div>
                <div className="mt-3 sm:mt-0 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold">
                  Target Corpus: n = 69 Empirical Synthesis
                </div>
              </div>

              {/* Exact PRISMA Flow Diagram Box Layout */}
              <div className="space-y-10 max-w-5xl mx-auto">
                {/* STAGE 1: IDENTIFICATION */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center relative">
                  {/* Left Purple Stage Badge */}
                  <div className="md:col-span-2 bg-indigo-600 text-white font-bold text-sm tracking-wide py-6 px-3 rounded-xl flex items-center justify-center text-center shadow-lg shadow-indigo-600/20">
                    Identification
                  </div>

                  {/* Main Flow Content */}
                  <div className="md:col-span-10 grid grid-cols-1 md:grid-cols-11 gap-2 items-center">
                    {/* Left Box */}
                    <div className="md:col-span-5 p-4 bg-slate-900 border-2 border-emerald-500/80 rounded-xl text-center shadow-md relative group">
                      <div className="text-xs font-semibold text-slate-200">
                        Records identified from Databases
                      </div>
                      <div className="text-sm font-black text-emerald-400 font-mono mt-1">
                        (n = 3,033)
                      </div>
                    </div>

                    {/* Horizontal Connector Arrow */}
                    <div className="md:col-span-1 flex items-center justify-center my-2 md:my-0 text-emerald-400">
                      <div className="flex items-center space-x-0.5">
                        <span className="text-lg font-bold">⇒</span>
                      </div>
                    </div>

                    {/* Right Excluded/Removed Box */}
                    <div className="md:col-span-5 p-4 bg-slate-900/90 border-2 border-emerald-500/60 rounded-xl text-center shadow-md">
                      <div className="text-xs font-semibold text-slate-200">
                        Duplicate records removed
                      </div>
                      <div className="text-sm font-black text-emerald-400 font-mono mt-1">
                        (n = 1,337)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Down Arrow 1 */}
                <div className="flex justify-start md:pl-28 pl-4 -my-6 text-emerald-400 font-black text-xl">
                  <span>⇓</span>
                </div>

                {/* STAGE 2: SCREENING */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center relative">
                  {/* Left Purple Stage Badge */}
                  <div className="md:col-span-2 bg-indigo-600 text-white font-bold text-sm tracking-wide py-6 px-3 rounded-xl flex items-center justify-center text-center shadow-lg shadow-indigo-600/20">
                    Screening
                  </div>

                  {/* Main Flow Content */}
                  <div className="md:col-span-10 grid grid-cols-1 md:grid-cols-11 gap-2 items-center">
                    {/* Left Box */}
                    <div className="md:col-span-5 p-4 bg-slate-900 border-2 border-emerald-500/80 rounded-xl text-center shadow-md">
                      <div className="text-xs font-semibold text-slate-200">
                        Records screened
                      </div>
                      <div className="text-sm font-black text-emerald-400 font-mono mt-1">
                        (n = 1,696)
                      </div>
                    </div>

                    {/* Horizontal Connector Arrow */}
                    <div className="md:col-span-1 flex items-center justify-center my-2 md:my-0 text-emerald-400">
                      <span className="text-lg font-bold">⇒</span>
                    </div>

                    {/* Right Excluded Box */}
                    <div className="md:col-span-5 p-4 bg-slate-900/90 border-2 border-emerald-500/60 rounded-xl text-left shadow-md">
                      <div className="text-xs font-bold text-slate-200">
                        Records excluded <span className="font-mono text-emerald-400">(n = 1,607)</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                        (Excluded by AI Scoring Pipeline, Score &lt; 10)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Down Arrow 2 */}
                <div className="flex justify-start md:pl-28 pl-4 -my-6 text-emerald-400 font-black text-xl">
                  <span>⇓</span>
                </div>

                {/* STAGE 3: ELIGIBILITY */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center relative">
                  {/* Left Purple Stage Badge */}
                  <div className="md:col-span-2 bg-indigo-600 text-white font-bold text-sm tracking-wide py-8 px-3 rounded-xl flex items-center justify-center text-center shadow-lg shadow-indigo-600/20">
                    Eligibility
                  </div>

                  {/* Main Flow Content */}
                  <div className="md:col-span-10 grid grid-cols-1 md:grid-cols-11 gap-2 items-center">
                    {/* Left Box */}
                    <div className="md:col-span-5 p-4 bg-slate-900 border-2 border-emerald-500/80 rounded-xl text-center shadow-md">
                      <div className="text-xs font-semibold text-slate-200">
                        Reports sought for retrieval
                      </div>
                      <div className="text-sm font-black text-emerald-400 font-mono mt-1">
                        (n = 89)
                      </div>
                    </div>

                    {/* Horizontal Connector Arrow */}
                    <div className="md:col-span-1 flex items-center justify-center my-2 md:my-0 text-emerald-400">
                      <span className="text-lg font-bold">⇒</span>
                    </div>

                    {/* Right Excluded Box */}
                    <div className="md:col-span-5 p-4 bg-slate-900/90 border-2 border-emerald-500/60 rounded-xl text-left shadow-md space-y-1">
                      <div className="text-xs font-bold text-slate-200">
                        Reports excluded <span className="font-mono text-emerald-400">(n = 20 total):</span>
                      </div>
                      <div className="text-[11px] text-slate-300 leading-tight">
                        • <strong>Reason 1:</strong> Conceptual or architectural proposals retained strictly for taxonomy <span className="font-mono text-emerald-400">(n = 16)</span>
                      </div>
                      <div className="text-[11px] text-slate-300 leading-tight">
                        • <strong>Reason 2:</strong> Methodological quality appraisal extraction failures <span className="font-mono text-emerald-400">(n = 4)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Down Arrow 3 */}
                <div className="flex justify-start md:pl-28 pl-4 -my-6 text-emerald-400 font-black text-xl">
                  <span>⇓</span>
                </div>

                {/* STAGE 4: INCLUSION */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center relative">
                  {/* Left Purple Stage Badge */}
                  <div className="md:col-span-2 bg-indigo-600 text-white font-bold text-sm tracking-wide py-6 px-3 rounded-xl flex items-center justify-center text-center shadow-lg shadow-indigo-600/20">
                    Inclusion
                  </div>

                  {/* Main Flow Content */}
                  <div className="md:col-span-10 grid grid-cols-1 md:grid-cols-11 gap-2 items-center">
                    {/* Left Box */}
                    <div className="md:col-span-5 p-5 bg-emerald-950/80 border-2 border-emerald-400 rounded-xl text-center shadow-xl">
                      <div className="text-xs font-bold text-slate-100">
                        Studies included in quantitative empirical synthesis
                      </div>
                      <div className="text-base font-black text-emerald-300 font-mono mt-1">
                        (n = 69)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 p-5 bg-cyan-950/30 border border-cyan-500/30 rounded-2xl flex items-start space-x-3 text-xs text-cyan-200">
                <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <p>
                  <strong>Methodological Rigor:</strong> The review utilized automated LLM screening (Gemini 3.6 Flash) with a secondary Gemma-3-27b validation sample achieving <strong>100% agreement</strong> across n=50 papers.
                </p>
              </div>
            </motion.div>
          )}

          {/* TAB 2: PHASE 1 SCREENING */}
          {activeTab === "phase1" && (
            <motion.div
              key="phase1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              {/* Steps Table */}
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-x-auto">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-cyan-400" />
                  <span>Phase 1: Identification & Abstract-Level Screening Pipeline</span>
                </h3>

                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-cyan-400 font-mono">
                      <th className="py-3 px-3">Step</th>
                      <th className="py-3 px-3">Tool / Method</th>
                      <th className="py-3 px-3">Input</th>
                      <th className="py-3 px-3">Output</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {SLR_PHASE1_STEPS.map((s) => (
                      <tr key={s.step} className="hover:bg-slate-900/60">
                        <td className="py-3 px-3 font-semibold text-white">{s.step}</td>
                        <td className="py-3 px-3 text-cyan-300">{s.method}</td>
                        <td className="py-3 px-3 text-slate-400 font-mono">{s.input}</td>
                        <td className="py-3 px-3 font-mono font-bold text-emerald-400">{s.output}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Score Distribution Breakdown */}
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-2">Final Relevance Score Distribution (1–10)</h3>
                <p className="text-xs text-slate-400 mb-6">
                  Threshold: Score = 10 required for inclusion in Gold Set (89 papers).
                </p>

                <div className="space-y-3">
                  {SLR_SCORE_DISTRIBUTION.map((item) => (
                    <div key={item.score} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className={item.score === 10 ? "font-bold text-amber-400" : "text-slate-300"}>
                          Score {item.score}: {item.description}
                        </span>
                        <span className="font-bold text-cyan-300">{item.count} papers</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            item.score === 10
                              ? "bg-amber-400"
                              : item.score >= 8
                              ? "bg-cyan-400"
                              : "bg-slate-700"
                          }`}
                          style={{ width: `${Math.min(100, (item.count / 1135) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: PHASE 2 EVIDENCE & MMAT */}
          {activeTab === "phase2" && (
            <motion.div
              key="phase2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              {/* Phase 2 Table */}
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-x-auto">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                  <FileCheck className="w-5 h-5 text-cyan-400" />
                  <span>Phase 2: Full-Text Evidence Synthesis</span>
                </h3>

                <table className="w-full text-left border-collapse text-xs mb-6">
                  <thead>
                    <tr className="border-b border-slate-800 text-cyan-400 font-mono">
                      <th className="py-3 px-3">Step</th>
                      <th className="py-3 px-3">Tool / Method</th>
                      <th className="py-3 px-3">Input</th>
                      <th className="py-3 px-3">Output</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {SLR_PHASE2_STEPS.map((s) => (
                      <tr key={s.step} className="hover:bg-slate-900/60">
                        <td className="py-3 px-3 font-semibold text-white">{s.step}</td>
                        <td className="py-3 px-3 text-cyan-300">{s.method}</td>
                        <td className="py-3 px-3 text-slate-400 font-mono">{s.input}</td>
                        <td className="py-3 px-3 font-mono font-bold text-emerald-400">{s.output}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* 5 Extracted Evidence Fields */}
                <h4 className="font-bold text-white text-xs uppercase font-mono tracking-wider text-cyan-300 mb-3">
                  The 5 Extracted Evidence Fields:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {SLR_FIELDS.map((f) => (
                    <div key={f.name} className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                      <span className="font-bold font-mono text-cyan-400 block text-xs">{f.name}</span>
                      <span className="text-[11px] text-slate-400">{f.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* MMAT Scores Matrix */}
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-4">MMAT Quality Appraisal Breakdown</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {SLR_MMAT_SCORES.map((m) => (
                    <div key={m.scoreRange} className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
                      <span className="text-2xl font-black font-mono text-cyan-400 block">{m.count} Papers</span>
                      <span className="text-xs font-bold text-white block mt-1">MMAT Score {m.scoreRange}</span>
                      <span className="text-[11px] text-slate-400 block mt-1">{m.category}</span>
                      <span className="text-[11px] font-mono text-emerald-400 block mt-2 pt-2 border-t border-slate-800">
                        {m.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: KEY FINDINGS */}
          {activeTab === "findings" && (
            <motion.div
              key="findings"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {SLR_KEY_FINDINGS.map((kf, idx) => (
                <div
                  key={kf.title}
                  className="p-6 rounded-3xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 transition-all shadow-2xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl font-black font-mono text-cyan-400">{kf.metric}</span>
                      <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">{kf.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{kf.text}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-800/80 text-[11px] font-mono text-cyan-400">
                    Validated across 89 Gold Set synthesis papers
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
