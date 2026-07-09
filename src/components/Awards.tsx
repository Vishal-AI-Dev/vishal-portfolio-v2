"use client";

import { motion } from "framer-motion";
import { awards } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06 },
  }),
};

// ─── Certificate data ─────────────────────────────────────────────────────────
type CertLogo =
  | { type: "simpleicon"; slug: string; color: string }
  | { type: "devicon"; path: string }
  | { type: "text"; label: string };

type Certificate = {
  logo: CertLogo;
  title: string;
  issuer: string;
  verifyUrl?: string;
};

const SIMPLEICONS_BASE = "https://cdn.simpleicons.org/";
const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";

const certificates: Certificate[] = [
  {
    logo: { type: "devicon", path: "azure/azure-original.svg" },
    title: "Microsoft Azure AI Fundamentals",
    issuer: "Microsoft",
    verifyUrl: "https://learn.microsoft.com/en-us/users/vishals-9006/credentials/776682adcbd43e01",
  },
  {
    logo: { type: "simpleicon", slug: "ea", color: "888888" },
    title: "Software Engineering Job Simulation",
    issuer: "Electronic Arts × Forage",
    verifyUrl: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/j43dGscQHtJJ57N54/a77WE3de8qrxWferQ_j43dGscQHtJJ57N54_xixnrKPaDKWonLDdC_1737712440165_completion_certificate.pdf",
  },
  {
    logo: { type: "text", label: "NPTEL" },
    title: "Database Management Systems",
    issuer: "NPTEL / IIT",
  },
  {
    logo: { type: "devicon", path: "python/python-original.svg" },
    title: "Advanced Python: Classes and Functions",
    issuer: "LinkedIn Learning",
    verifyUrl: "https://www.linkedin.com/learning/certificates/f9b20e4a62e7eeb8802b70de930b211a0353ef83c5d62fc0f84ad9f0fde39c0c",
  },
  {
    logo: { type: "devicon", path: "linkedin/linkedin-original.svg" },
    title: "Program Management for IT Professionals",
    issuer: "LinkedIn Learning",
    verifyUrl: "https://www.linkedin.com/learning/certificates/4b5aceb82ca23cd83ecb4c68d43305d6c477252a13cac9d34a99874c3d5206c0",
  },
];

function CertLogo({ logo }: { logo: CertLogo }) {
  if (logo.type === "simpleicon") {
    return (
      <img
        src={`${SIMPLEICONS_BASE}${logo.slug}/${logo.color}`}
        alt={logo.slug}
        width={18}
        height={18}
        loading="lazy"
        style={{ display: "block", flexShrink: 0 }}
      />
    );
  }
  if (logo.type === "devicon") {
    return (
      <img
        src={`${DEVICON_BASE}${logo.path}`}
        alt="devicon"
        width={18}
        height={18}
        loading="lazy"
        style={{ display: "block", flexShrink: 0, opacity: 0.8 }}
      />
    );
  }
  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 9,
        color: "#888",
        display: "inline-flex",
        alignItems: "center",
        flexShrink: 0,
      }}
    >
      {logo.label}
    </span>
  );
}

function CertCard({ cert, index }: { cert: Certificate; index: number }) {
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      data-cursor="hover"
      style={{
        background: "#0D0D0D",
        border: "0.5px solid #1A1A1A",
        borderRadius: 8,
        padding: "16px 18px",
      }}
    >
      {/* Top row: logo + issuer + checkmark */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <CertLogo logo={cert.logo} />
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "var(--muted)",
            flex: 1,
          }}
        >
          {cert.issuer}
        </span>
        <i
          className="ti ti-circle-check"
          style={{ fontSize: 14, color: "var(--accent)", flexShrink: 0 }}
        />
      </div>

      {/* Title */}
      <p
        style={{
          fontSize: 13,
          color: "var(--text)",
          fontWeight: 500,
          marginTop: 8,
          lineHeight: 1.4,
        }}
      >
        {cert.title}
      </p>

      {/* Verify link */}
      {cert.verifyUrl && (
        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
          style={{
            display: "inline-block",
            marginTop: 10,
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "var(--accent)",
            textDecoration: "none",
          }}
        >
          Verify →
        </a>
      )}
    </motion.div>
  );
}

export default function Awards() {
  return (
    <section id="awards" className="py-20 max-w-5xl mx-auto px-6">
      <motion.p
        custom={0}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#C8FF00] mb-10"
      >
        Recognition
      </motion.p>

      {/* Awards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        {awards.map((award, i) => (
          <motion.div
            key={i}
            custom={i + 1}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="p-4 bg-[var(--color-surface)] rounded-[8px] border border-[var(--color-border)]"
            style={{ display: "flex", flexDirection: "column" }}
          >
            <span className="text-xl mb-3 block">{award.medal}</span>
            <p className="text-sm font-medium text-[var(--color-text-primary)] mb-1">
              {award.prize} — {award.event}
            </p>
            <p className="text-xs text-[var(--color-text-secondary)] mb-2">
              {award.institution}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: "auto" }}>
              <span className="font-mono text-[11px] bg-[var(--color-tag-bg)] text-[var(--color-tag-text)] px-2 py-0.5 rounded-[4px]">
                {award.date}
              </span>
              {award.link && (
                <a
                  href={award.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--accent)",
                    textDecoration: "none",
                  }}
                >
                  Post →
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certifications */}
      <div>
        <motion.p
          custom={6}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#C8FF00] mb-4"
        >
          Certifications
        </motion.p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 10,
          }}
        >
          {certificates.map((cert, i) => (
            <CertCard key={i} cert={cert} index={i + 7} />
          ))}
        </div>
      </div>
    </section>
  );
}
