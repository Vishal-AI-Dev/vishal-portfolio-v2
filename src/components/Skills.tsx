"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillDetails, type SkillDetail } from "@/lib/data";

// ─── Skill categories ─────────────────────────────────────────────────────────
const SKILL_CATEGORIES = [
  {
    label: "LANGUAGES",
    skills: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    label: "AI & AUTOMATION",
    skills: ["OpenCV", "NumPy", "LangChain", "n8n", "Streamlit", "Prompt Arch."],
  },
  {
    label: "BACKEND",
    skills: ["FastAPI", "NestJS", "Node.js", "Express", "React", "Next.js"],
  },
  {
    label: "INFRASTRUCTURE",
    skills: ["MongoDB", "PostgreSQL", "Docker", "Azure", "Git", "JWT", "RBAC"],
  },
];

// ─── Devicon CDN mappings ─────────────────────────────────────────────────────
const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";

const deviconMap: Record<string, string> = {
  Python: "python/python-original.svg",
  JavaScript: "javascript/javascript-original.svg",
  TypeScript: "typescript/typescript-original.svg",
  React: "react/react-original.svg",
  "Next.js": "nextjs/nextjs-original.svg",
  "Node.js": "nodejs/nodejs-original.svg",
  FastAPI: "fastapi/fastapi-original.svg",
  NestJS: "nestjs/nestjs-original.svg",
  MongoDB: "mongodb/mongodb-original.svg",
  PostgreSQL: "postgresql/postgresql-original.svg",
  Docker: "docker/docker-original.svg",
  Git: "git/git-original.svg",
  Azure: "azure/azure-original.svg",
  NumPy: "numpy/numpy-original.svg",
  OpenCV: "opencv/opencv-original.svg",
};

function SkillIcon({ name, bright }: { name: string; bright?: boolean }) {
  const path = deviconMap[name];
  if (path) {
    return (
      <img
        src={`${DEVICON_BASE}${path}`}
        alt={name}
        width={18}
        height={18}
        loading="lazy"
        style={{
          filter: name === "Next.js" ? "invert(1)" : undefined,
          opacity: bright ? 1 : 0.8,
          display: "block",
          flexShrink: 0,
        }}
      />
    );
  }
  const letters = name.replace(/\s+/g, "").substring(0, 2).toUpperCase();
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 18,
        height: 18,
        background: "#1A1A1A",
        borderRadius: 3,
        fontFamily: "var(--font-mono)",
        fontSize: 9,
        color: "var(--accent)",
        flexShrink: 0,
        lineHeight: 1,
      }}
    >
      {letters}
    </span>
  );
}

// ─── Popover content ──────────────────────────────────────────────────────────
function SkillPopoverContent({ detail }: { detail: SkillDetail }) {
  const levelStyle: React.CSSProperties =
    detail.level === "Expert"
      ? { background: "rgba(200,255,0,0.1)", color: "#C8FF00" }
      : detail.level === "Advanced"
      ? { background: "rgba(255,255,255,0.06)", color: "var(--text)" }
      : { background: "transparent", color: "var(--muted)", border: "0.5px solid #252525" };

  return (
    <div>
      {/* Row 1: name + level badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
          marginBottom: 10,
        }}
      >
        <span style={{ fontSize: 14, color: "var(--text)", fontWeight: 500 }}>
          {detail.name}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            padding: "2px 8px",
            borderRadius: 3,
            whiteSpace: "nowrap",
            flexShrink: 0,
            ...levelStyle,
          }}
        >
          {detail.level}
        </span>
      </div>

      {/* Row 2: used in */}
      <div style={{ marginBottom: 10 }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "var(--muted)",
            display: "block",
            marginBottom: 4,
          }}
        >
          Used in:
        </span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {detail.usedIn.map((project) => (
            <span
              key={project}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--muted-2)",
                border: "0.5px solid #1A1A1A",
                padding: "2px 8px",
                borderRadius: 3,
              }}
            >
              {project}
            </span>
          ))}
        </div>
      </div>

      {/* Row 3: note */}
      <p
        style={{
          fontSize: 12,
          color: "var(--muted)",
          lineHeight: 1.6,
          fontStyle: "italic",
          margin: 0,
        }}
      >
        {detail.note}
      </p>
    </div>
  );
}

// ─── Single skill chip ────────────────────────────────────────────────────────
function SkillChip({
  name,
  isOpen,
  onToggle,
  isMobile,
}: {
  name: string;
  isOpen: boolean;
  onToggle: () => void;
  isMobile: boolean;
}) {
  const detail = skillDetails[name];

  return (
    <div
      style={{ position: "relative" }}
      data-skill-popover={name}
    >
      <motion.button
        data-cursor="hover"
        onClick={onToggle}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          height: 36,
          padding: "0 14px",
          background: "#111111",
          border: `0.5px solid ${isOpen ? "rgba(200,255,0,0.3)" : "#1A1A1A"}`,
          borderRadius: 6,
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: isOpen ? "var(--text)" : "var(--muted)",
          cursor: "pointer",
          transition: "border-color 0.15s, color 0.15s",
          whiteSpace: "nowrap",
        }}
        whileHover={{
          borderColor: "rgba(200,255,0,0.3)",
          color: "var(--text)",
        }}
      >
        <SkillIcon name={name} bright={isOpen} />
        {name}
      </motion.button>

      {/* Desktop popover — shown only when not mobile */}
      {!isMobile && (
        <AnimatePresence>
          {isOpen && detail && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              style={{
                position: "absolute",
                bottom: "calc(100% + 8px)",
                left: 0,
                background: "#0D0D0D",
                border: "0.5px solid #252525",
                borderRadius: 8,
                padding: "16px 18px",
                minWidth: 220,
                zIndex: 50,
                boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
              }}
            >
              {/* Caret triangle */}
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 20,
                  width: 0,
                  height: 0,
                  borderLeft: "6px solid transparent",
                  borderRight: "6px solid transparent",
                  borderTop: "6px solid #252525",
                  pointerEvents: "none",
                }}
              />
              <SkillPopoverContent detail={detail} />
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

// ─── Main Skills section ──────────────────────────────────────────────────────
export default function Skills() {
  const [openSkill, setOpenSkill] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Escape key + outside click
  useEffect(() => {
    if (!openSkill) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenSkill(null);
    };

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as Element;
      if (!target.closest("[data-skill-popover]")) {
        setOpenSkill(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [openSkill]);

  const handleToggle = (skill: string) => {
    setOpenSkill((prev) => (prev === skill ? null : skill));
  };

  const openDetail = openSkill ? skillDetails[openSkill] : null;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-20 max-w-5xl mx-auto px-6"
      style={{ overflow: "visible" }}
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#C8FF00] mb-10"
      >
        Technical Skills
      </motion.p>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 32,
          overflow: "visible",
        }}
      >
        {SKILL_CATEGORIES.map((category, ci) => (
          <motion.div
            key={category.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: ci * 0.08 }}
            style={{ overflow: "visible" }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--muted)",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                display: "block",
                marginBottom: 12,
              }}
            >
              {category.label}
            </span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                overflow: "visible",
              }}
            >
              {category.skills.map((skill) => (
                <SkillChip
                  key={skill}
                  name={skill}
                  isOpen={openSkill === skill}
                  onToggle={() => handleToggle(skill)}
                  isMobile={isMobile}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        {isMobile && openSkill && openDetail && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpenSkill(null)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.6)",
                zIndex: 49,
              }}
            />
            {/* Bottom sheet */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              style={{
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                background: "#0D0D0D",
                border: "0.5px solid #252525",
                borderRadius: "16px 16px 0 0",
                padding: "24px 18px 32px",
                zIndex: 50,
                maxHeight: "80vh",
                overflowY: "auto",
              }}
            >
              {/* Drag handle */}
              <div
                style={{
                  width: 36,
                  height: 4,
                  background: "#252525",
                  borderRadius: 2,
                  margin: "0 auto 20px",
                }}
              />
              <SkillPopoverContent detail={openDetail} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
