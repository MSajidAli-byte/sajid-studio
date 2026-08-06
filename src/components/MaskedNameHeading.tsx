import React, { useState, useRef } from "react";
import profileMask from "../assets/images/sajid_ai_profile_mask_1786040844475.jpg";
import cyberBg from "../assets/images/cyber_ai_mask_bg_1786040823827.jpg";

interface MaskedNameHeadingProps {
  firstName?: string;
  lastName?: string;
  className?: string;
}

export const MaskedNameHeading: React.FC<MaskedNameHeadingProps> = ({
  firstName = "M SAJID",
  lastName = "ALI",
  className = "",
}) => {
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const fullText = `${firstName} ${lastName}`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePos({ x: -500, y: -500 });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-block cursor-pointer select-none py-2 px-1 ${className}`}
    >
      {/* Base Layer: Crisp Light Gradient Typography */}
      <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-cyan-300 to-blue-400">
        {fullText}
      </h1>

      {/* Radial Spotlight Masked Layer 1: Revealed under mouse radius across ALL letters */}
      <h1
        aria-hidden="true"
        className={`absolute inset-0 py-2 px-1 text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text pointer-events-none transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage: `url(${profileMask})`,
          backgroundSize: "cover",
          backgroundPosition: "center 25%",
          WebkitBackgroundClip: "text",
          WebkitMaskImage: `radial-gradient(circle 125px at ${mousePos.x}px ${mousePos.y}px, black 30%, transparent 100%)`,
          maskImage: `radial-gradient(circle 125px at ${mousePos.x}px ${mousePos.y}px, black 30%, transparent 100%)`,
          filter: "drop-shadow(0 0 25px rgba(6,182,212,0.95))",
        }}
      >
        {fullText}
      </h1>

      {/* Radial Spotlight Masked Layer 2: Cyber Grid accent aura around cursor */}
      <h1
        aria-hidden="true"
        className={`absolute inset-0 py-2 px-1 text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-transparent bg-clip-text pointer-events-none transition-opacity duration-300 ${
          isHovered ? "opacity-90" : "opacity-0"
        }`}
        style={{
          backgroundImage: `url(${cyberBg})`,
          backgroundSize: "150% 150%",
          backgroundPosition: "center",
          WebkitBackgroundClip: "text",
          WebkitMaskImage: `radial-gradient(circle 75px at ${mousePos.x}px ${mousePos.y}px, black 10%, transparent 100%)`,
          maskImage: `radial-gradient(circle 75px at ${mousePos.x}px ${mousePos.y}px, black 10%, transparent 100%)`,
        }}
      >
        {fullText}
      </h1>

      {/* Floating Radial Cursor Pulse Indicator */}
      {isHovered && (
        <div
          className="absolute w-24 h-24 rounded-full border border-cyan-400/50 bg-cyan-500/10 pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 blur-xs shadow-[0_0_30px_rgba(6,182,212,0.5)]"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
          }}
        />
      )}
    </div>
  );
};
