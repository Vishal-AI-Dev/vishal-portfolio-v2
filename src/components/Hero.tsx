"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Mail } from "lucide-react";
import Image from "next/image";

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center max-w-5xl mx-auto px-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-[1fr_420px] gap-12 w-full items-center py-20">
        {/* Left column: text content */}
        <div>
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[var(--color-text-secondary)] mb-6"
          >
            <span className="inline-flex items-center gap-2">
              <img
                src="/images/sendiee-icon.svg"
                alt="Sendiee"
                width={16}
                height={16}
                style={{ display: "inline-block", verticalAlign: "middle" }}
              />
              Software Engineer @ Sendiee
            </span>
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="font-sans font-medium leading-[0.95] tracking-[-0.04em] mb-6"
            style={{ fontSize: "clamp(3rem, 8vw, 6.5rem)" }}
          >
            Vishal S.
            <span
              className="inline-block w-[3px] h-[0.8em] bg-[var(--color-text-primary)] ml-2 align-middle animate-blink"
              aria-hidden="true"
            />
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-sm text-[var(--color-text-secondary)] max-w-xl mb-10 leading-relaxed"
          >
            Building intelligent full-stack systems at the intersection of AI
            automation and modern web architecture.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex items-center gap-3 mb-12 flex-wrap"
          >
            <a
              href="#projects"
              data-cursor="hover"
              className="px-5 py-2.5 text-sm font-medium rounded-[4px] hover:opacity-80 transition-opacity duration-200"
              style={{ background: "#C8FF00", color: "#080808" }}
            >
              View Projects
            </a>
            <a
              href="/assets/Vishal Resume.pdf"
              download
              data-cursor="hover"
              className="px-5 py-2.5 text-sm font-medium border border-[var(--color-border)] text-[var(--color-text-primary)] rounded-[4px] hover:bg-[var(--color-surface)] transition-colors duration-200"
            >
              Download CV
            </a>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex items-center gap-5"
          >
            <a
              href="https://github.com/Vishal-AI-Dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              data-cursor="hover"
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-200"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/vishal-s-snsce/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              data-cursor="hover"
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-200"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href="mailto:vishal.aideveloper@gmail.com"
              aria-label="Email"
              data-cursor="hover"
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-200"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right column: large photo */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="hidden md:block"
          style={{
            position: "relative",
            height: "72vh",
            maxHeight: 620,
            borderRadius: 8,
            overflow: "hidden",
            border: "0.5px solid var(--color-border)",
          }}
        >
          <Image
            src="/images/vishal.jpg"
            alt="Vishal S"
            fill
            unoptimized
            priority
            style={{ objectFit: "cover", objectPosition: "top center" }}
          />
          {/* Subtle gradient at bottom */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, rgba(8,8,8,0.4) 0%, transparent 50%)",
              pointerEvents: "none",
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity: scrollIndicatorOpacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <i
            className="ti ti-chevron-down"
            style={{ fontSize: 16, color: "#555555" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
