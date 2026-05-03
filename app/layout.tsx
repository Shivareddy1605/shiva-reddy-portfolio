import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shiva Reddy | DevOps & Cloud Engineer",
  description:
    "Portfolio of Shiva Reddy — Cloud-native DevOps engineer specializing in Kubernetes, CI/CD, and scalable infrastructure.",
  keywords: [
    "DevOps",
    "Cloud Engineer",
    "Kubernetes",
    "Docker",
    "AWS",
    "Jenkins",
    "Java",
    "Spring Boot",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased noise">{children}</body>
    </html>
  );
}
