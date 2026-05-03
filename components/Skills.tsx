"use client";
import { useEffect, useRef } from "react";

const skillGroups = [
  {
    category: "Cloud & DevOps",
    accent: "cyan",
    icon: "☁️",
    skills: [
      { name: "Kubernetes", level: 85 },
      { name: "Docker", level: 90 },
      { name: "Jenkins", level: 82 },
      { name: "AWS", level: 75 },
      { name: "IBM Cloud", level: 80 },
      { name: "Istio", level: 72 },
      { name: "Git / GitHub", level: 88 },
    ],
  },
  {
    category: "Monitoring & Security",
    accent: "green",
    icon: "📊",
    skills: [
      { name: "Prometheus", level: 78 },
      { name: "Grafana", level: 80 },
      { name: "mTLS / Zero Trust", level: 70 },
      { name: "IAM & Access Control", level: 73 },
      { name: "Cybersecurity Principles", level: 68 },
    ],
  },
  {
    category: "Backend Development",
    accent: "amber",
    icon: "⚙️",
    skills: [
      { name: "Java", level: 85 },
      { name: "Spring Boot", level: 80 },
      { name: "J2EE", level: 75 },
      { name: "SQL", level: 78 },
      { name: "REST API Design", level: 82 },
    ],
  },
  {
    category: "AI / ML & Frontend",
    accent: "green",
    icon: "🤖",
    skills: [
      { name: "Python", level: 72 },
      { name: "YOLOv3 / OpenCV", level: 75 },
      { name: "HTML / CSS", level: 80 },
      { name: "JavaScript", level: 65 },
      { name: "AI Fundamentals", level: 68 },
    ],
  },
];

const accentBar: Record<string, string> = {
  cyan: "bg-gradient-to-r from-cyan-400 to-cyan-600",
  green: "bg-gradient-to-r from-green-400 to-green-600",
  amber: "bg-gradient-to-r from-amber-400 to-orange-500",
};

const accentText: Record<string, string> = {
  cyan: "text-cyan-400",
  green: "text-green-400",
  amber: "text-amber-400",
};

const accentBorder: Record<string, string> = {
  cyan: "border-cyan-400/20",
  green: "border-green-400/20",
  amber: "border-amber-400/20",
};

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            // Animate bars
            e.target.querySelectorAll<HTMLElement>(".skill-bar-fill").forEach((bar) => {
              const target = bar.dataset.level || "0";
              bar.style.width = `${target}%`;
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    ref.current?.querySelectorAll(".animate-on-scroll").forEach((el) => {
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-28" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4 animate-on-scroll">
          <span className="font-mono text-xs text-cyan-400">04.</span>
          <span className="font-mono text-xs text-[#8b949e] uppercase tracking-widest">
            Skills
          </span>
          <div className="flex-1 h-px bg-[#1c2333]" />
        </div>
        <h2 className="text-3xl font-display font-bold text-[#e6edf3] mb-4 animate-on-scroll">
          Technical Stack
        </h2>
        <p className="text-[#8b949e] mb-16 animate-on-scroll max-w-xl">
          A broad-but-grounded toolkit built through real project work, not
          just tutorials.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, gi) => (
            <div
              key={group.category}
              className={`animate-on-scroll rounded-xl border ${accentBorder[group.accent]} bg-[#0d1117] p-6`}
              style={{ animationDelay: `${gi * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-lg">{group.icon}</span>
                <h3 className={`font-mono text-sm font-bold ${accentText[group.accent]}`}>
                  {group.category}
                </h3>
              </div>

              <div className="space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-mono text-xs text-[#8b949e]">
                        {skill.name}
                      </span>
                      <span className={`font-mono text-xs ${accentText[group.accent]} opacity-60`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1 bg-[#1c2333] rounded-full overflow-hidden">
                      <div
                        className={`skill-bar-fill h-full rounded-full transition-all duration-1000 ease-out ${accentBar[group.accent]}`}
                        data-level={skill.level}
                        style={{ width: "0%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Chip cloud */}
        <div className="mt-12 animate-on-scroll">
          <p className="font-mono text-xs text-[#484f58] uppercase tracking-widest mb-4">
            Also familiar with
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Microservices Architecture",
              "Service Mesh",
              "Zero-Downtime Deployments",
              "mTLS",
              "COCO Dataset",
              "Object Detection",
              "GPS Integration",
              "RESTful APIs",
              "SQL Schema Design",
              "Agile",
              "Technical Documentation",
            ].map((item) => (
              <span
                key={item}
                className="font-mono text-xs px-3 py-1 rounded-full border border-[#1c2333] text-[#484f58] hover:text-[#8b949e] hover:border-[#2d3f5c] transition-colors cursor-default"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
