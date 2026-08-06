import React from "react";
import { motion } from "motion/react";
import { Cpu, Award, GraduationCap, CheckCircle2, ShieldCheck } from "lucide-react";
import { SKILLS_MATRIX, CERTIFICATIONS, EDUCATION } from "../data/portfolioData";

export const SkillsCertifications: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-slate-900 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>TECHNICAL PROFICIENCY & CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills, <span className="text-cyan-400">Certifications</span> & Education
          </h2>
        </div>

        {/* Skills Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SKILLS_MATRIX.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 transition-all shadow-xl"
            >
              <h3 className="text-base font-bold text-cyan-300 mb-4 font-mono pb-2 border-b border-slate-800 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>{cat.category}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-200 text-xs font-mono border border-slate-800 hover:border-cyan-500/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications & Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Certifications */}
          <div className="lg:col-span-6 bg-slate-950/80 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Professional Certifications</h3>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="p-4 rounded-xl bg-slate-900 border border-slate-800/80 flex items-start justify-between">
                  <div>
                    <div className="text-sm font-bold text-white">{cert.title}</div>
                    <div className="text-xs text-slate-400">{cert.issuer}</div>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800">
                    {cert.year} {cert.hours ? `(${cert.hours})` : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-6 bg-slate-950/80 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Academic Qualifications</h3>
            </div>

            <div className="space-y-6">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="p-5 rounded-2xl bg-slate-900 border border-slate-800/80 space-y-2">
                  <div className="text-base font-bold text-cyan-300">{edu.degree}</div>
                  <div className="text-xs font-medium text-slate-300">{edu.institution}</div>
                  <p className="text-xs text-slate-400 leading-relaxed">{edu.details}</p>
                  {edu.thesis && (
                    <div className="text-[11px] font-mono text-cyan-400 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                      <strong>Thesis:</strong> "{edu.thesis}"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
