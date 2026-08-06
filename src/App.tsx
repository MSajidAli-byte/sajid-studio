import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { SlrResearchShowcase } from "./components/SlrResearchShowcase";
import { ResearchPapers } from "./components/ResearchPapers";
import { SkillsCertifications } from "./components/SkillsCertifications";
import { Footer } from "./components/Footer";
import { AiTwinDrawer } from "./components/AiTwinDrawer";
import { ResumeModal } from "./components/ResumeModal";

export default function App() {
  const [aiTwinOpen, setAiTwinOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Sticky Header Navigation */}
      <Navbar
        onOpenAiTwin={() => setAiTwinOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Sections */}
      <main>
        <Hero
          onOpenAiTwin={() => setAiTwinOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <About />
        <ExperienceTimeline />
        <FeaturedProjects />
        <SlrResearchShowcase />
        <ResearchPapers />
        <SkillsCertifications />
      </main>

      {/* Footer */}
      <Footer
        onOpenAiTwin={() => setAiTwinOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Slide-over Interactive AI Twin Chat */}
      <AiTwinDrawer
        isOpen={aiTwinOpen}
        onClose={() => setAiTwinOpen(false)}
      />

      {/* Full Resume Viewer & Printer Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
