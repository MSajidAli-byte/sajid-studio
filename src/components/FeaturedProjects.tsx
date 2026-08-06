import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Code,
  ExternalLink,
  Sparkles,
  Play,
  Cpu,
  Layers,
  Check,
  Bot,
  Send,
  X,
  FileText,
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import { ProjectItem } from "../types";

export const FeaturedProjects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeTab, setActiveTab] = useState<"ats" | "rag" | null>(null);

  // State for Interactive ATS Resume Demo Widget
  const [resumeText, setResumeText] = useState(
    "Senior AI/ML Engineer with experience in Python, PyTorch, RAG architectures, FastAPI, Docker, and FAISS vector databases."
  );
  const [jobDescription, setJobDescription] = useState(
    "Looking for a Senior AI/ML Engineer to build enterprise RAG pipelines, deploy FastAPI microservices with Docker, and optimize vector search."
  );
  const [atsLoading, setAtsLoading] = useState(false);
  const [atsResult, setAtsResult] = useState<any>(null);

  // State for Interactive RAG Query Sandbox Demo Widget
  const [ragQuery, setRagQuery] = useState("What was the result of the hardware RNG entropy optimization?");
  const [ragLoading, setRagLoading] = useState(false);
  const [ragResponse, setRagResponse] = useState<any>(null);

  const handleRunAtsAnalysis = async () => {
    setAtsLoading(true);
    try {
      const res = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, jobDescription }),
      });
      const data = await res.json();
      setAtsResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setAtsLoading(false);
    }
  };

  const handleRunRagQuery = async () => {
    setRagLoading(true);
    try {
      // Query Sajid's AI Twin API with RAG context
      const res = await fetch("/api/chat-ai-twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: ragQuery }),
      });
      const data = await res.json();
      setRagResponse(data);
    } catch (err) {
      console.error(err);
    } finally {
      setRagLoading(false);
    }
  };

  return (
    <section id="projects" className="py-20 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Code className="w-3.5 h-3.5 text-cyan-400" />
            <span>FEATURED ENTERPRISE SYSTEMS & AI AGENTS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Production <span className="text-cyan-400">AI Projects</span> & Case Studies
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            From automated proctoring & LLM resume analysis to enterprise RAG document engines and high-speed sniper bots.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-2xl hover:-translate-y-1 backdrop-blur-sm relative overflow-hidden"
            >
              {/* Subtle accent glow top border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-medium">
                    {project.category}
                  </span>
                  {project.hasInteractiveDemo && (
                    <span className="inline-flex items-center space-x-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3" />
                      <span>Interactive Live Demo</span>
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm font-semibold text-cyan-400/90 mb-4">
                  {project.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-2 mb-6 text-xs text-slate-300">
                  {project.bullets.map((b, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-slate-800">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md bg-slate-950 text-slate-300 text-[11px] font-mono border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Actions */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setSelectedProject(project)}
                    id={`view-details-${project.id}`}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold flex items-center justify-center space-x-2 transition-colors border border-slate-700"
                  >
                    <span>View Architecture Details</span>
                  </button>

                  {project.id === "ats-resume-checker" && (
                    <button
                      onClick={() => setActiveTab("ats")}
                      id="launch-ats-widget-btn"
                      className="py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center space-x-1.5 shrink-0 transition-all shadow-md shadow-cyan-500/20"
                    >
                      <Play className="w-3.5 h-3.5 fill-slate-950" />
                      <span>Try ATS Analyzer</span>
                    </button>
                  )}

                  {project.id === "rag-document-qa" && (
                    <button
                      onClick={() => setActiveTab("rag")}
                      id="launch-rag-widget-btn"
                      className="py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center space-x-1.5 shrink-0 transition-all shadow-md shadow-cyan-500/20"
                    >
                      <Play className="w-3.5 h-3.5 fill-slate-950" />
                      <span>Try RAG Query</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* INTERACTIVE DEMO WIDGET CONTAINER */}
        <AnimatePresence>
          {activeTab && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-slate-900 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl mb-16 relative"
            >
              <button
                onClick={() => setActiveTab(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {activeTab === "ats" && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Interactive ATS Resume Checker Demo</h3>
                      <p className="text-xs text-slate-400">Powered by Gemini / LLaMA-8B resume compatibility analyzer</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-cyan-300 mb-1">Resume Content Text</label>
                      <textarea
                        rows={5}
                        value={resumeText}
                        onChange={(e) => setResumeText(e.target.value)}
                        className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:border-cyan-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-cyan-300 mb-1">Job Description (JD)</label>
                      <textarea
                        rows={5}
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                        className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:border-cyan-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleRunAtsAnalysis}
                    disabled={atsLoading}
                    id="run-ats-demo-btn"
                    className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center space-x-2 transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50"
                  >
                    {atsLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    <span>{atsLoading ? "Analyzing Resume & Skills..." : "Run AI Resume Match Analysis"}</span>
                  </button>

                  {atsResult && (
                    <div className="p-5 bg-slate-950 border border-cyan-500/30 rounded-2xl space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-slate-400">ATS Match Analysis Result:</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-2xl font-black text-cyan-400">{atsResult.matchScore || 88}%</span>
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                            {atsResult.matchLevel || "High Alignment"}
                          </span>
                        </div>
                      </div>

                      {atsResult.summary && (
                        <p className="text-xs text-slate-300 italic bg-slate-900 p-3 rounded-xl">
                          "{atsResult.summary}"
                        </p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="font-semibold text-emerald-400 block mb-1">Matched Skills:</span>
                          <div className="flex flex-wrap gap-1">
                            {(atsResult.matchedSkills || ["Python", "FastAPI", "RAG", "Docker"]).map((s: string) => (
                              <span key={s} className="px-2 py-0.5 bg-emerald-950 text-emerald-300 border border-emerald-500/30 rounded">
                                ✓ {s}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="font-semibold text-amber-400 block mb-1">Missing / Unmatched Skills:</span>
                          <div className="flex flex-wrap gap-1">
                            {(atsResult.missingSkills || ["Kubernetes"]).map((s: string) => (
                              <span key={s} className="px-2 py-0.5 bg-amber-950 text-amber-300 border border-amber-500/30 rounded">
                                ! {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "rag" && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                      <Search className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Interactive RAG Query Sandbox Demo</h3>
                      <p className="text-xs text-slate-400">Query Sajid's indexed CV knowledge base with vector retrieval context</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-cyan-300">Enter Document QA Prompt:</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={ragQuery}
                        onChange={(e) => setRagQuery(e.target.value)}
                        className="flex-1 p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-200 focus:border-cyan-500 focus:outline-none"
                      />
                      <button
                        onClick={handleRunRagQuery}
                        disabled={ragLoading}
                        className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center space-x-2 transition-all shrink-0 disabled:opacity-50"
                      >
                        {ragLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                        <span>{ragLoading ? "Retrieving..." : "Query RAG"}</span>
                      </button>
                    </div>
                  </div>

                  {ragResponse && (
                    <div className="p-5 bg-slate-950 border border-cyan-500/30 rounded-2xl space-y-2">
                      <span className="text-xs font-mono text-cyan-400 block">RAG Answer & Evidence Citation:</span>
                      <p className="text-xs text-slate-200 leading-relaxed bg-slate-900 p-3 rounded-xl">
                        {ragResponse.reply}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* PROJECT DETAILS MODAL */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative overflow-y-auto max-h-[90vh]"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="mb-6">
                  <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-xs font-mono">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-3">{selectedProject.title}</h3>
                  <p className="text-sm font-semibold text-cyan-400">{selectedProject.subtitle}</p>
                </div>

                <div className="space-y-4 text-sm text-slate-300 mb-8">
                  <p className="leading-relaxed">{selectedProject.description}</p>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider font-mono text-cyan-300 pt-2 border-t border-slate-800">
                    Key Architectural Highlights:
                  </h4>
                  <ul className="space-y-2 text-xs">
                    {selectedProject.bullets.map((b, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800 mb-6">
                  {selectedProject.techStack.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-lg bg-slate-950 text-slate-300 text-xs font-mono border border-slate-800">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
