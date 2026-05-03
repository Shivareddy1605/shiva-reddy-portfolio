"use client";
import { useEffect, useRef } from "react";

const experiences = [
  {
    role: "AI DevOps Engineer Intern",
    company: "Rooman Technologies Pvt. Ltd.",
    period: "Sep 2024 – Dec 2024",
    type: "Internship",
    accent: "cyan",
    highlights: [
      "Designed and deployed a cloud-native ride-sharing platform on IBM Cloud using Docker, Kubernetes, and Jenkins — reducing deployment cycle time by 80%.",
      "Built end-to-end CI/CD pipelines with automated build, test, and deployment stages, enabling zero-downtime releases across multiple microservices.",
      "Configured Istio service mesh for secure microservice communication using mutual TLS (mTLS), enforcing zero-trust networking.",
      "Established real-time observability infrastructure using Prometheus metrics collection and Grafana dashboards for cluster health, latency, and error rate monitoring.",
    ],
    tags: ["Docker", "Kubernetes", "Jenkins", "Istio", "Prometheus", "Grafana", "IBM Cloud"],
    logo: "RT",
  },
  {
    role: "AWS & Cybersecurity Intern",
    company: "TechByHeart",
    period: "2022 – 2023",
    type: "Internship",
    accent: "green",
    highlights: [
      "Contributed to AWS infrastructure optimization that improved system uptime by 30%, supporting production-grade application reliability.",
      "Gained hands-on exposure to core AWS services: EC2 compute, S3 object storage, IAM access management, and VPC network architecture.",
      "Assisted in implementing cybersecurity monitoring practices including threat identification, access control auditing, and network security assessments.",
      "Collaborated with development teams to enhance application stability and operational efficiency through infrastructure-level improvements.",
    ],
    tags: ["AWS EC2", "AWS S3", "IAM", "VPC", "Cybersecurity", "Cloud Architecture"],
    logo: "TH",
  },
];

export default function Experience() {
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
    <section id="experience" className="py-28" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4 animate-on-scroll">
          <span className="font-mono text-xs text-cyan-400">03.</span>
          <span className="font-mono text-xs text-[#8b949e] uppercase tracking-widest">
            Experience
          </span>
          <div className="flex-1 h-px bg-[#1c2333]" />
        </div>
        <h2 className="text-3xl font-display font-bold text-[#e6edf3] mb-12 animate-on-scroll">
          Where I&apos;ve Worked
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/40 via-[#1c2333] to-transparent hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div
                key={exp.company}
                className="animate-on-scroll relative md:pl-20"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-6 top-6 w-4 h-4 rounded-full border-2 hidden md:block ${
                    exp.accent === "cyan"
                      ? "border-cyan-400 bg-cyan-400/20"
                      : "border-green-400 bg-green-400/20"
                  }`}
                />

                {/* Card */}
                <div
                  className={`rounded-xl border bg-[#0d1117] p-7 transition-all duration-300 ${
                    exp.accent === "cyan"
                      ? "border-cyan-400/20 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.06)]"
                      : "border-green-400/20 hover:border-green-400/40 hover:shadow-[0_0_30px_rgba(74,222,128,0.06)]"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4">
                      {/* Company logo placeholder */}
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                          exp.accent === "cyan"
                            ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/20"
                            : "bg-green-400/10 text-green-400 border border-green-400/20"
                        }`}
                      >
                        {exp.logo}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-[#e6edf3] text-lg">
                          {exp.role}
                        </h3>
                        <p
                          className={`font-mono text-sm ${
                            exp.accent === "cyan"
                              ? "text-cyan-400"
                              : "text-green-400"
                          }`}
                        >
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="font-mono text-xs text-[#484f58]">
                        {exp.period}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded border border-[#1c2333] text-[#484f58] font-mono">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-3 mb-5">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-[#8b949e] leading-relaxed">
                        <span
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                            exp.accent === "cyan" ? "bg-cyan-400" : "bg-green-400"
                          }`}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2 py-0.5 rounded bg-[#080c10] border border-[#1c2333] text-[#484f58]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16 animate-on-scroll">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs text-[#484f58] uppercase tracking-widest">
              Education
            </span>
            <div className="flex-1 h-px bg-[#1c2333]" />
          </div>
          <div className="rounded-xl border border-[#1c2333] bg-[#0d1117] p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#080c10] border border-[#1c2333] flex items-center justify-center font-mono text-xs font-bold text-[#484f58]">
                KVG
              </div>
              <div>
                <h3 className="font-display font-bold text-[#e6edf3]">
                  B.E. Computer Science & Engineering
                </h3>
                <p className="text-sm text-[#8b949e]">
                  KVG College of Engineering, Sullia (VTU Affiliated)
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-[#484f58]">
              Dec 2021 – Jul 2025
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
