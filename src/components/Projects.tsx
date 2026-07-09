"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import ProjectModal from "./ProjectModal";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06 },
  }),
};

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 max-w-5xl mx-auto px-6">
      <motion.p
        custom={0}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#C8FF00] mb-10"
      >
        Selected Work
      </motion.p>

      <div className="border-t border-[var(--color-border)]">
        {projects.map((project, i) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={i}
            onClick={() => setActiveProject(project)}
          />
        ))}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}

function ProjectRow({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      custom={index + 1}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, delay: i * 0.06 },
        }),
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative py-6 border-b border-[var(--color-border)] px-2 -mx-2 rounded-[4px] cursor-pointer overflow-hidden"
      style={{ position: "relative" }}
    >
      {/* hover background slide-in */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{
          position: "absolute",
          inset: 0,
          background: "var(--color-surface)",
          borderRadius: 4,
          transformOrigin: "left",
          pointerEvents: "none",
        }}
      />

      <div className="relative flex gap-4 md:gap-8">
        {/* Number */}
        <span
          className="font-mono text-xs pt-0.5 shrink-0 w-6 transition-colors duration-200"
          style={{ color: hovered ? "var(--color-accent)" : "var(--color-text-secondary)" }}
        >
          {project.number}
        </span>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1">
              <h3
                className="text-sm font-medium mb-2 transition-colors duration-200"
                style={{ color: hovered ? "#C8FF00" : "var(--color-text-primary)" }}
              >
                {project.title}
              </h3>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] bg-[var(--color-tag-bg)] text-[var(--color-tag-text)] px-2 py-0.5 rounded-[4px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {/* tagline + description fade-in on hover */}
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-xl">
                {project.tagline}
              </p>
              <AnimatePresence>
                {hovered && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-xs text-[var(--color-text-secondary)] leading-relaxed max-w-xl mt-1 overflow-hidden"
                    style={{ opacity: 0.7 }}
                  >
                    Click to view deep-dive →
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Status + arrow */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs text-[var(--color-text-secondary)]">
                {project.status}
              </span>
              <AnimatePresence>
                {hovered && (
                  <motion.span
                    initial={{ x: -8, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -8, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="text-[var(--color-text-secondary)]"
                  >
                    <ArrowRight size={16} />
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
