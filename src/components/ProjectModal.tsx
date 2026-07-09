"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import type { Project } from "@/lib/data";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: "var(--font-mono, monospace)",
  fontSize: 10,
  color: "var(--color-text-secondary)",
  letterSpacing: "0.12em",
  textTransform: "uppercase" as const,
  marginBottom: 12,
};

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.85)",
              backdropFilter: "blur(4px)",
              zIndex: 100,
            }}
          />

          {/* panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            style={{
              position: "fixed",
              right: 0,
              top: 0,
              bottom: 0,
              width: "min(680px, 100vw)",
              background: "#0D0D0D",
              borderLeft: "0.5px solid #1A1A1A",
              overflowY: "auto",
              padding: "48px 40px",
              zIndex: 101,
            }}
          >
            {/* sticky close bar */}
            <div style={{
              position: "sticky",
              top: 0,
              background: "#0D0D0D",
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: 24,
              zIndex: 1,
              paddingBottom: 8,
            }}>
              <button
                onClick={onClose}
                aria-label="Close"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--color-text-secondary)",
                  padding: 4,
                  display: "flex",
                  transition: "color 0.15s",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--color-accent)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--color-text-secondary)")}
              >
                <X size={20} />
              </button>
            </div>

            {/* number + title */}
            <div style={{ marginBottom: 8 }}>
              <span style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: 12,
                color: "var(--color-text-secondary)",
              }}>
                {project.number} —
              </span>
            </div>
            <h2 style={{
              fontSize: 28,
              fontWeight: 600,
              color: "var(--color-text-primary)",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              margin: "0 0 8px 0",
            }}>
              {project.title}
            </h2>
            <p style={{ fontSize: 14, color: "var(--color-text-secondary)", margin: 0 }}>
              {project.tagline}
            </p>

            {/* status + links */}
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginTop: 20 }}>
              <span style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: 11,
                color: "var(--color-text-secondary)",
                background: "var(--color-tag-bg)",
                padding: "3px 10px",
                borderRadius: 4,
              }}>
                {project.status}
              </span>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: 11,
                    color: "var(--color-text-secondary)",
                    border: "0.5px solid var(--color-border)",
                    padding: "6px 14px",
                    borderRadius: 4,
                    textDecoration: "none",
                    transition: "border-color 0.15s, color 0.15s",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--color-accent)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-accent)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--color-border)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-text-secondary)";
                  }}
                >
                  <GithubIcon size={13} /> View Code
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: 11,
                    background: "var(--color-accent)",
                    color: "#080808",
                    padding: "6px 14px",
                    borderRadius: 4,
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  <ExternalLink size={12} /> Live Site
                </a>
              )}
            </div>

            {/* tech stack */}
            <div style={{ marginTop: 28 }}>
              <p style={LABEL_STYLE}>Tech Stack</p>
              <motion.div
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.04 } } }}
                style={{ display: "flex", flexWrap: "wrap", gap: 6 }}
              >
                {project.stack.map((tech) => (
                  <motion.span
                    key={tech}
                    variants={{
                      hidden: { opacity: 0, scale: 0.9 },
                      show: { opacity: 1, scale: 1 },
                    }}
                    style={{
                      fontFamily: "var(--font-mono, monospace)",
                      fontSize: 12,
                      background: "var(--color-tag-bg)",
                      color: "var(--color-tag-text)",
                      padding: "4px 12px",
                      borderRadius: 4,
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            {/* divider */}
            <div style={{ height: "0.5px", background: "#1A1A1A", margin: "28px 0" }} />

            {/* overview */}
            <div style={{ marginBottom: 28 }}>
              <p style={LABEL_STYLE}>Overview</p>
              <p style={{ fontSize: 15, color: "var(--color-text-secondary)", lineHeight: 1.8, margin: 0 }}>
                {project.overview}
              </p>
            </div>

            {/* process */}
            <div style={{ marginBottom: 28 }}>
              <p style={LABEL_STYLE}>Process</p>
              <motion.div
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.07 } } }}
                style={{ display: "flex", flexDirection: "column", gap: 24 }}
              >
                {project.how.map((step, i) => (
                  <motion.div
                    key={i}
                    variants={{
                      hidden: { opacity: 0, x: -12 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
                    }}
                  >
                    <p style={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: "var(--color-text-primary)",
                      borderLeft: "2px solid var(--color-accent)",
                      paddingLeft: 12,
                      margin: "0 0 6px 0",
                    }}>
                      {step.step}
                    </p>
                    <p style={{
                      fontSize: 14,
                      color: "var(--color-text-secondary)",
                      lineHeight: 1.7,
                      paddingLeft: 12,
                      margin: 0,
                    }}>
                      {step.detail}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* outcome */}
            {project.outcome && (
              <div>
                <p style={LABEL_STYLE}>Outcome</p>
                <div style={{
                  background: "rgba(200,255,0,0.04)",
                  border: "0.5px solid rgba(200,255,0,0.12)",
                  borderRadius: 6,
                  padding: "16px 20px",
                }}>
                  <p style={{ fontSize: 14, color: "var(--color-text-secondary)", lineHeight: 1.7, margin: 0 }}>
                    {project.outcome}
                  </p>
                </div>
              </div>
            )}

            {/* bottom padding */}
            <div style={{ height: 48 }} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
