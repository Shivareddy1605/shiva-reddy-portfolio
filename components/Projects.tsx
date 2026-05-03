"use client";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    id: "01",
    title: "Cloud-Native CI/CD Platform",
    tagline: "Zero-downtime releases at scale",
    description:
      "Architected a production-grade microservices platform for a ride-sharing application, deployed on IBM Cloud Kubernetes Service. Built an end-to-end automated delivery pipeline that eliminated manual handoffs and reduced deployment effort by 80%.",
    impact: [
      "80% reduction in manual deployment effort",
      "Zero-downtime rolling deployments across 3+ microservices",
      "mTLS-secured service mesh via Istio",
      "Real-time observability with sub-100ms alerting",
    ],
    stack: ["Docker", "Kubernetes", "Jenkins", "Istio", "Prometheus", "Grafana", "IBM Cloud"],
    type: "DevOps & Infrastructure",
    accent: "cyan",
    featured: true,
  },
  {
    id: "02",
    title: "Real-Time Object Detection System",
    tagline: "20+ FPS inference on standard hardware",
    description:
      "Implemented a deep learning inference pipeline using YOLOv3 for real-time multi-class object detection on video streams and live webcam feeds. Optimized the frame processing pipeline to achieve smooth, production-ready throughput without specialized GPU hardware.",
    impact: [
      "20+ FPS sustained throughput on CPU hardware",
      "80+ object class detection using COCO dataset",
      "Bounding box annotation with confidence scoring",
      "Scalable pipeline design for additional model integration",
    ],
    stack: ["Python", "YOLOv3", "OpenCV", "COCO Dataset", "NumPy"],
    type: "AI / Machine Learning",
    accent: "green",
    featured: true,
  },
  {
    id: "03",
    title: "On-Route Aid — Roadside Assistance",
    tagline: "GPS-powered emergency service platform",
    description:
      "Designed and built the complete backend for an on-demand roadside assistance application, connecting drivers in distress to nearby towing, fuel delivery, and repair services via GPS-based proximity matching.",
    impact: [
      "RESTful API design for users, providers & service requests",
      "GPS-based real-time provider matching & ETA calculation",
      "Normalized SQL schema with relational integrity",
      "Scalable backend architecture with Spring Boot",
    ],
    stack: ["Java", "Spring Boot", "SQL", "REST APIs", "GPS Services"],
    type: "Full-Stack Backend",
    accent: "amber",
    featured: false,
  },
];

const accentStyles: Record<string, Record<string, string>> = {
  cyan: {
    border: "border-cyan-400/20",
    bg: "bg-cyan-400/5",
    text: "text-cyan-400",
    badge: "bg-cyan-400/10 text-cyan-400 border-cyan-400/20",
    glow: "hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.08)]",
    dot: "bg-cyan-400",
  },
  green: {
    border: "border-green-400/20",
    bg: "bg-green-400/5",
    text: "text-green-400",
    badge: "bg-green-400/10 text-green-400 border-green-400/20",
    glow: "hover:border-green-400/40 hover:shadow-[0_0_30px_rgba(74,222,128,0.08)]",
    dot: "bg-green-400",
  },
  amber: {
    border: "border-amber-400/20",
    bg: "bg-amber-400/5",
    text: "text-amber-400",
    badge: "bg-amber-400/10 text-amber-400 border-amber-400/20",
    glow: "hover:border-amber-400/40 hover:shadow-[0_0_30px_rgba(251,191,36,0.08)]",
    dot: "bg-amber-400",
  },
};

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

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
    <section id="projects" className="py-28 relative" ref={ref}>
      {/* Subtle bg gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-cyan-400/[0.02] via-transparent to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4 animate-on-scroll">
          <span className="font-mono text-xs text-cyan-400">02.</span>
          <span className="font-mono text-xs text-[#8b949e] uppercase tracking-widest">
            Featured Projects
          </span>
          <div className="flex-1 h-px bg-[#1c2333]" />
        </div>
        <h2 className="text-3xl font-display font-bold text-[#e6edf3] mb-3 animate-on-scroll">
          Things I&apos;ve Built
        </h2>
        <p className="text-[#8b949e] mb-16 max-w-xl animate-on-scroll">
          From Kubernetes clusters to neural network pipelines — each project
          solves a real problem with a measurable outcome.
        </p>

        {/* Featured projects (top 2) */}
        <div className="space-y-6 mb-8">
          {projects
            .filter((p) => p.featured)
            .map((project, i) => {
              const a = accentStyles[project.accent];
              return (
                <div
                  key={project.id}
                  className={`animate-on-scroll rounded-xl border ${a.border} bg-[#0d1117] p-8 transition-all duration-300 ${a.glow} cursor-default`}
                  style={{ animationDelay: `${i * 100}ms` }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                    {/* Left */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className={`font-mono text-xs ${a.text} opacity-60`}
                        >
                          {project.id}
                        </span>
                        <span
                          className={`text-xs font-mono px-2 py-0.5 rounded border ${a.badge}`}
                        >
                          {project.type}
                        </span>
                        {project.featured && (
                          <span className="text-xs font-mono px-2 py-0.5 rounded border border-[#2d3f5c] text-[#484f58]">
                            Featured
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-display font-bold text-[#e6edf3] mb-1">
                        {project.title}
                      </h3>
                      <p className={`text-sm font-mono ${a.text} mb-4`}>
                        {project.tagline}
                      </p>
                      <p className="text-[#8b949e] text-sm leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Stack tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-xs px-2 py-1 rounded bg-[#080c10] border border-[#1c2333] text-[#8b949e]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right: impact */}
                    <div className="lg:w-72 flex-shrink-0">
                      <div
                        className={`rounded-lg border ${a.border} ${a.bg} p-5`}
                      >
                        <div
                          className={`font-mono text-xs ${a.text} mb-3 uppercase tracking-wider`}
                        >
                          Key Outcomes
                        </div>
                        <ul className="space-y-2">
                          {project.impact.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#8b949e]"
                            >
                              <span className={`${a.dot} w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0`} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Third project — smaller card */}
        {projects
          .filter((p) => !p.featured)
          .map((project) => {
            const a = accentStyles[project.accent];
            return (
              <div
                key={project.id}
                className={`animate-on-scroll rounded-xl border ${a.border} bg-[#0d1117] p-6 transition-all duration-300 ${a.glow}`}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`font-mono text-xs ${a.text} opacity-60`}>
                        {project.id}
                      </span>
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded border ${a.badge}`}
                      >
                        {project.type}
                      </span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-[#e6edf3] mb-1">
                      {project.title}
                    </h3>
                    <p className={`text-xs font-mono ${a.text} mb-3`}>
                      {project.tagline}
                    </p>
                    <p className="text-[#8b949e] text-sm leading-relaxed mb-4 max-w-2xl">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs px-2 py-0.5 rounded bg-[#080c10] border border-[#1c2333] text-[#8b949e]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {project.impact.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#8b949e]"
                      >
                        <span className={`${a.dot} w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
      </div>
    </section>
  );
}
