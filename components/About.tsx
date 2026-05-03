"use client";
import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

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

  return (
    <section id="about" className="py-28 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-16 animate-on-scroll">
          <span className="font-mono text-xs text-cyan-400">01.</span>
          <span className="font-mono text-xs text-[#8b949e] uppercase tracking-widest">
            About Me
          </span>
          <div className="flex-1 h-px bg-[#1c2333]" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: bio */}
          <div className="animate-on-scroll">
            <h2 className="text-3xl font-display font-bold text-[#e6edf3] mb-6 leading-tight">
              Infrastructure is code.
              <br />
              <span className="text-gradient">Code is craft.</span>
            </h2>
            <div className="space-y-4 text-[#8b949e] leading-relaxed">
              <p>
                I&apos;m a Computer Science engineer who thinks in pipelines and
                architects in containers. My work lives at the intersection of
                cloud infrastructure, automation, and backend systems — where
                eliminating manual toil is the highest form of engineering.
              </p>
              <p>
                During my internship at Rooman Technologies (in collaboration
                with IBM), I designed and deployed a production-grade
                cloud-native platform that reduced release cycle effort by{" "}
                <span className="text-cyan-400 font-medium">80%</span> through
                fully automated CI/CD pipelines. I don&apos;t just deploy code;
                I build the systems that make deployments invisible.
              </p>
              <p>
                My curiosity extends into AI/ML — I&apos;ve built real-time
                object detection pipelines achieving{" "}
                <span className="text-cyan-400 font-medium">20+ FPS</span>{" "}
                performance — and full-stack Java development, giving me a
                rare ability to speak the language of every layer in the stack.
              </p>
            </div>

            {/* Quick facts */}
            <div className="mt-8 space-y-2">
              {[
                ["Location", "Yadgir, Karnataka, India"],
                ["Education", "B.E. CS&E — KVG College of Engineering"],
                ["Languages", "English, Kannada, Telugu, Hindi"],
                ["Open to", "Remote & Hybrid Roles"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex gap-3 font-mono text-xs border-b border-[#1c2333] py-2"
                >
                  <span className="text-cyan-400 w-24 flex-shrink-0">
                    {label}
                  </span>
                  <span className="text-[#8b949e]">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: tech orbit / card */}
          <div className="animate-on-scroll">
            {/* Terminal card */}
            <div className="rounded-lg border border-[#1c2333] bg-[#0d1117] overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1c2333] bg-[#080c10]">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="font-mono text-xs text-[#484f58] ml-2">
                  shiva@devops:~$
                </span>
              </div>
              {/* Terminal body */}
              <div className="p-5 font-mono text-xs space-y-2">
                <p>
                  <span className="text-cyan-400">$</span>{" "}
                  <span className="text-[#8b949e]">cat profile.json</span>
                </p>
                <pre className="text-[#8b949e] leading-relaxed whitespace-pre-wrap">
{`{
  "role": "DevOps & Cloud Engineer",
  "focus": [
    "Kubernetes orchestration",
    "CI/CD automation",
    "Microservices architecture",
    "AWS infrastructure"
  ],
  "stack": {
    "infra": ["Docker", "K8s", "Istio"],
    "ci_cd": ["Jenkins", "Git", "GitHub"],
    "cloud": ["AWS", "IBM Cloud"],
    "backend": ["Java", "Spring Boot"],
    "monitoring": ["Prometheus", "Grafana"]
  },
  "available": true,
  "seeking": "Entry-level DevOps/SWE"
}`}
                </pre>
                <p>
                  <span className="text-green-400">✔</span>{" "}
                  <span className="text-[#484f58]">profile loaded</span>
                </p>
              </div>
            </div>

            {/* Cert badges */}
            <div className="mt-4 grid grid-cols-1 gap-2">
              {[
                {
                  name: "AI-DevOps Engineer",
                  issuer: "Rooman × IBM × Wadhwani",
                  color: "cyan",
                },
                {
                  name: "AI for Beginners",
                  issuer: "HP LIFE",
                  color: "green",
                },
                {
                  name: "Life Skills 2.0",
                  issuer: "Communication & Leadership",
                  color: "amber",
                },
              ].map((cert) => (
                <div
                  key={cert.name}
                  className={`flex items-center justify-between px-4 py-2.5 rounded border ${
                    cert.color === "cyan"
                      ? "border-cyan-400/20 bg-cyan-400/5"
                      : cert.color === "green"
                      ? "border-green-400/20 bg-green-400/5"
                      : "border-amber-400/20 bg-amber-400/5"
                  }`}
                >
                  <div>
                    <div
                      className={`font-mono text-xs font-medium ${
                        cert.color === "cyan"
                          ? "text-cyan-400"
                          : cert.color === "green"
                          ? "text-green-400"
                          : "text-amber-400"
                      }`}
                    >
                      {cert.name}
                    </div>
                    <div className="text-[10px] text-[#484f58] mt-0.5">
                      {cert.issuer}
                    </div>
                  </div>
                  <svg
                    className={`w-4 h-4 ${
                      cert.color === "cyan"
                        ? "text-cyan-400"
                        : cert.color === "green"
                        ? "text-green-400"
                        : "text-amber-400"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
