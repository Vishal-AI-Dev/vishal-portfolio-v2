"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

function LinkedinIcon({ size = 16 }: { size?: number }) {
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

export default function Contact() {
  return (
    <section id="contact" className="py-20 max-w-5xl mx-auto px-6">
      <motion.p
        custom={0}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#C8FF00] mb-10 text-center"
      >
        Get in Touch
      </motion.p>

      <div className="text-center max-w-xl mx-auto">
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-[var(--color-text-primary)] mb-4"
        >
          Let&apos;s build something.
        </motion.h2>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-10"
        >
          Open to full-time remote roles and contract work with European
          engineering teams. Response within 24 hours.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col gap-3 items-center"
        >
          <a
            href="mailto:vishal.aideveloper@gmail.com"
            className="group flex items-center gap-2.5 w-full max-w-sm justify-center py-3 px-6 border border-[var(--color-border)] rounded-[4px] text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] transition-colors duration-200"
          >
            <Mail size={16} className="text-[var(--color-text-secondary)]" />
            vishal.aideveloper@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/vishal-s-snsce/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 w-full max-w-sm justify-center py-3 px-6 border border-[var(--color-border)] rounded-[4px] text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] transition-colors duration-200"
          >
            <LinkedinIcon size={16} />
            LinkedIn →
          </a>
        </motion.div>

        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-mono text-xs text-[var(--color-text-secondary)] mt-8 tracking-widest"
        >
          EN · DE · TA
        </motion.p>
      </div>
    </section>
  );
}
