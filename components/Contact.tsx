"use client";
import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".animate-on-scroll").forEach((el) => {
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("shivareddymp49@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-28 relative" ref={ref}>
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-cyan-400/[0.03] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4 animate-on-scroll">
          <span className="font-mono text-xs text-cyan-400">05.</span>
          <span className="font-mono text-xs text-[#8b949e] uppercase tracking-widest">
            Contact
          </span>
          <div className="flex-1 h-px bg-[#1c2333]" />
        </div>

        <div className="max-w-2xl animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#e6edf3] mb-4 leading-tight">
            Let&apos;s Build
            <br />
            <span className="text-gradient">Something Together</span>
          </h2>
          <p className="text-[#8b949e] leading-relaxed mb-10">
            I&apos;m actively seeking entry-level DevOps, Cloud, and Software
            Engineering roles. If you&apos;re building infrastructure that
            needs to be reliable, automated, and scalable — I&apos;d love to
            talk.
          </p>

          {/* Contact options */}
          <div className="space-y-3 mb-10">
            {/* Email */}
            <div className="flex items-center justify-between rounded-lg border border-[#1c2333] bg-[#0d1117] px-5 py-4 group hover:border-cyan-400/30 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded border border-[#1c2333] bg-[#080c10] flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#484f58]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <div className="font-mono text-xs text-[#484f58] uppercase tracking-wider mb-0.5">Email</div>
                  <div className="font-mono text-sm text-[#e6edf3]">shivareddymp49@gmail.com</div>
                </div>
              </div>
              <button
                onClick={copyEmail}
                className="font-mono text-xs text-[#484f58] hover:text-cyan-400 transition-colors px-3 py-1.5 rounded border border-transparent hover:border-cyan-400/20"
              >
                {copied ? "✓ Copied" : "Copy"}
              </button>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 rounded-lg border border-[#1c2333] bg-[#0d1117] px-5 py-4 hover:border-[#2d3f5c] transition-all">
              <div className="w-8 h-8 rounded border border-[#1c2333] bg-[#080c10] flex items-center justify-center">
                <svg className="w-4 h-4 text-[#484f58]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <div>
                <div className="font-mono text-xs text-[#484f58] uppercase tracking-wider mb-0.5">Phone</div>
                <div className="font-mono text-sm text-[#e6edf3]">+91 886 158 3493</div>
              </div>
            </div>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/shivareddymp1605"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#1c2333] bg-[#0d1117] px-5 py-4 hover:border-cyan-400/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded border border-[#1c2333] bg-[#080c10] flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#484f58]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-mono text-xs text-[#484f58] uppercase tracking-wider mb-0.5">LinkedIn</div>
                  <div className="font-mono text-sm text-[#e6edf3]">shivareddymp1605</div>
                </div>
              </div>
              <svg className="w-4 h-4 text-[#484f58] group-hover:text-cyan-400 transition-colors" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 font-mono text-xs text-[#484f58]">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            Yadgir, Karnataka, India — Open to Remote & Hybrid Opportunities
          </div>
        </div>
      </div>
    </section>
  );
}
