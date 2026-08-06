import React from "react";
import { Github, Linkedin, Mail, ArrowUp, Bot, BookOpen, ShieldCheck } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

interface FooterProps {
  onOpenAiTwin: () => void;
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAiTwin, onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/80">
          {/* Column 1: Brand */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center space-x-2 text-white font-bold text-base">
              <span className="w-8 h-8 rounded-lg bg-cyan-500 text-slate-950 font-mono flex items-center justify-center font-black">
                SA
              </span>
              <span>M SAJID ALI</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Senior AI/ML Engineer & Security Architect specializing in production RAG systems, Agentic AI, and regulated compliance.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-white text-xs font-mono uppercase tracking-wider mb-3">Portfolio Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">About & Summary</a></li>
              <li><a href="#experience" className="hover:text-cyan-400 transition-colors">Professional Experience</a></li>
              <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Featured AI Projects</a></li>
              <li><a href="#slr-research" className="hover:text-cyan-400 transition-colors">SLR Literature Review</a></li>
              <li><a href="#papers" className="hover:text-cyan-400 transition-colors">IEEE & Springer Papers</a></li>
            </ul>
          </div>

          {/* Column 3: Contact & Links */}
          <div>
            <h4 className="font-bold text-white text-xs font-mono uppercase tracking-wider mb-3">Connect & Research</h4>
            <ul className="space-y-2 font-mono">
              <li>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center space-x-2 hover:text-cyan-400 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </li>
              <li>
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-cyan-400 transition-colors">
                  <Github className="w-3.5 h-3.5 text-cyan-400" />
                  <span>GitHub Profile</span>
                </a>
              </li>
              <li>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-cyan-400 transition-colors">
                  <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>LinkedIn Network</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: AI Twin CTA */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center space-x-2 text-cyan-300 font-bold">
              <Bot className="w-4 h-4 text-cyan-400" />
              <span>Interactive AI Assistant</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Inquire directly about Sajid's RAG architectures, security experience, or publication metrics.
            </p>
            <button
              onClick={onOpenAiTwin}
              id="footer-ai-twin-btn"
              className="w-full py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors"
            >
              Launch AI Twin Chat
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} M Sajid Ali. All rights reserved. Built with React, Tailwind CSS & Gemini AI.
          </div>

          <button
            onClick={scrollToTop}
            id="back-to-top-btn"
            className="mt-4 sm:mt-0 p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors flex items-center space-x-1"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
