"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import StatsStrip from "./StatsStrip";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  const stripRef = useRef<HTMLDivElement>(null);
  const stripInView = useInView(stripRef, { once: true, margin: "-60px" });

  return (
    <section id="about" className="py-20 max-w-5xl mx-auto px-6">
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#C8FF00] mb-10"
      >
        About
      </motion.p>

      {/* ── Top row: heading + para 1 on left · image on right ── */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-12 items-start mb-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className="text-xl font-medium mb-6 text-[var(--color-text-primary)]">
            From game worlds to production systems.
          </h2>
          <p className="text-sm leading-[1.8] text-[var(--color-text-secondary)]">
            My engineering journey started not in a lecture hall but in a game
            engine. Building mechanics in Unity gave me a deep intuition for
            systems thinking — how components interact, how state flows, and
            how small changes cascade. That foundation became the lens through
            which I approach every technical challenge.
          </p>
        </motion.div>

        {/* Image — right column, natural height */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="hidden md:block w-full rounded-[4px] overflow-hidden border border-[var(--color-border)]"
        >
          <img
            src="/images/About.png.jpeg"
            alt="About Vishal"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </motion.div>
      </div>

      {/* ── Full-width: remaining paragraphs stretch to where image was ── */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="space-y-4 text-sm leading-[1.8] text-[var(--color-text-secondary)] mb-0"
      >
        <p>
          That curiosity led me to computer vision, where I built a facial
          recognition attendance system achieving 98.5% accuracy using
          Siamese Networks. Today, I channel that same precision into
          full-stack systems — architecting FastAPI backends, building
          internal workspace portals, and automating enterprise workflows
          with tools like n8n and LangChain.
        </p>
        <p>
          Currently an AI Software Engineer at Sendiee, Coimbatore — and
          open to remote roles with forward-thinking European engineering
          teams.
        </p>
      </motion.div>

      {/* Mobile: image shown below the text paragraphs */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="md:hidden w-full rounded-[4px] overflow-hidden border border-[var(--color-border)] mt-8"
      >
        <img
          src="/images/About.png.jpeg"
          alt="About Vishal"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </motion.div>

      {/* ── Stats strip — full width, counting animates on scroll ── */}
      <div ref={stripRef}>
        <StatsStrip inView={stripInView} />
      </div>
    </section>
  );
}
