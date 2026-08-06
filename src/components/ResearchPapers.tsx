import React from "react";
import { motion } from "motion/react";
import { BookOpen, ExternalLink, Award, FileText, CheckCircle } from "lucide-react";
import { RESEARCH_PAPERS } from "../data/portfolioData";

export const ResearchPapers: React.FC = () => {
  return (
    <section id="papers" className="py-20 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span>PEER-REVIEWED SCIENTIFIC PUBLICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Published <span className="text-cyan-400">ML Research</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Focusing on feature selection algorithms, imbalanced document classification, and inherent distinguishing metrics in IEEE Xplore and Springer.
          </p>
        </div>

        {/* Papers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {RESEARCH_PAPERS.map((paper, idx) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 shadow-2xl flex flex-col justify-between group backdrop-blur-sm relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold">
                    {paper.publisher} · {paper.year}
                  </span>
                  <BookOpen className="w-5 h-5 text-cyan-400 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors leading-snug">
                  "{paper.title}"
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  {paper.abstract}
                </p>
              </div>

              <div>
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono italic">{paper.citationsNote}</span>
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`paper-link-${paper.id}`}
                    className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 font-semibold text-xs flex items-center space-x-1.5 transition-all border border-cyan-500/30"
                  >
                    <span>Read Paper</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
