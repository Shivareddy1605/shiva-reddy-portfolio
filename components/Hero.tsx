"use client";
import { useEffect, useState } from "react";

const roles = [
  "DevOps Engineer",
  "Cloud Architect",
  "Backend Developer",
  "CI/CD Specialist",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 45);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-400/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-green-400/[0.03] blur-3xl pointer-events-none" />

      {/* Scan line effect */}
      <div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent pointer-events-none"
        style={{ animation: "scan 6s linear infinite", top: "0%" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Terminal badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-[#1c2333] bg-[#0d1117] mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="font-mono text-xs text-[#8b949e]">
              available for opportunities
            </span>
          </div>

          {/* Name */}
          <h1 className="font-mono text-5xl md:text-7xl font-bold leading-none mb-4 animate-fade-up delay-100">
            <span className="text-[#e6edf3]">Shiva</span>
            <br />
            <span className="text-gradient">Reddy</span>
          </h1>

          {/* Typewriter role */}
          <div className="font-mono text-xl md:text-2xl text-[#8b949e] mb-6 animate-fade-up delay-200 h-8 flex items-center">
            <span className="text-cyan-400 mr-2">&gt;</span>
            <span className="text-[#e6edf3]">{displayed}</span>
            <span className="inline-block w-0.5 h-6 bg-cyan-400 ml-0.5 animate-blink" />
          </div>

          {/* Tagline */}
          <p className="text-[#8b949e] text-lg max-w-xl leading-relaxed mb-10 animate-fade-up delay-300">
            I build{" "}
            <span className="text-[#e6edf3]">cloud-native systems</span> that
            ship faster, scale automatically, and break less often — turning
            infrastructure complexity into{" "}
            <span className="text-cyan-400">automated simplicity</span>.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 animate-fade-up delay-400">
            <a
              href="#projects"
              className="group px-6 py-3 bg-cyan-400 text-[#080c10] font-mono text-sm font-bold rounded hover:bg-cyan-300 transition-all duration-200 flex items-center gap-2"
            >
              View Projects
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-[#2d3f5c] text-[#e6edf3] font-mono text-sm rounded hover:border-cyan-400/50 hover:text-cyan-400 transition-all duration-200"
            >
              Get In Touch
            </a>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-8 mt-16 animate-fade-up delay-500">
            {[
              { value: "80%", label: "Deployment time saved" },
              { value: "3+", label: "Cloud certifications" },
              { value: "20+ FPS", label: "ML pipeline optimized" },
              { value: "30%", label: "Uptime improvement" },
            ].map((stat) => (
              <div key={stat.label} className="group">
                <div className="font-mono text-2xl font-bold text-gradient group-hover:scale-105 transition-transform">
                  {stat.value}
                </div>
                <div className="text-xs text-[#484f58] mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#484f58] animate-bounce">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}
