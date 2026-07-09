"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { experience, semesterGPA } from "@/lib/data";

const VISIBLE_BULLETS = 2;

function getYearFromPeriod(period: string): number {
  const match = period.match(/\d{4}/);
  return match ? parseInt(match[0]) : new Date().getFullYear();
}

// ─── Sendiee company detail card ─────────────────────────────────────────────
function SendieeCard() {
  return (
    <div
      style={{
        background: "#0D0D0D",
        border: "0.5px solid #1A1A1A",
        borderRadius: 8,
        padding: "20px 24px",
        marginTop: 16,
      }}
    >
      {/* Logo + name + tagline */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 16 }}>
        <div
          style={{
            width: 36,
            height: 36,
            background: "rgba(200,255,0,0.1)",
            color: "#C8FF00",
            fontWeight: 700,
            borderRadius: 6,
            fontFamily: "var(--font-mono)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            flexShrink: 0,
          }}
        >
          S
        </div>
        <div>
          <p style={{ fontSize: 15, fontWeight: 500, color: "var(--text)", marginBottom: 2 }}>
            Sendiee
          </p>
          <p style={{ fontSize: 12, color: "var(--muted)" }}>
            AI-Powered WhatsApp &amp; Instagram Marketing Platform · Official Meta Business Partner
          </p>
        </div>
      </div>

      {/* Details grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px 24px",
          marginBottom: 16,
        }}
      >
        {[
          ["Industry", "SaaS / Marketing Automation"],
          ["Location", "Coimbatore, Tamil Nadu, India"],
          ["Team size", "15+ people"],
          ["Stack used", "Python, FastAPI, Next.js, MongoDB, n8n, LangChain"],
        ].map(([key, val]) => (
          <div key={key}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--muted)",
                display: "block",
              }}
            >
              {key}
            </span>
            <p style={{ fontSize: 12, color: "var(--text)", marginTop: 2 }}>{val}</p>
          </div>
        ))}
      </div>

      {/* Link chips */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a
          href="https://www.sendiee.com/about"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
          className="detail-link"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            border: "0.5px solid #252525",
            padding: "4px 12px",
            borderRadius: 4,
          }}
        >
          sendiee.com →
        </a>
        <a
          href="https://www.linkedin.com/company/sendiee"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
          className="detail-link"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            border: "0.5px solid #252525",
            padding: "4px 12px",
            borderRadius: 4,
          }}
        >
          LinkedIn →
        </a>
      </div>
    </div>
  );
}

// ─── SNS College detail card with GPA chart ───────────────────────────────────
function SNSCard({ isOpen }: { isOpen: boolean }) {
  return (
    <div
      style={{
        background: "#0D0D0D",
        border: "0.5px solid #1A1A1A",
        borderRadius: 8,
        padding: "20px 24px",
        marginTop: 16,
      }}
    >
      {/* Logo + name + tagline */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 16 }}>
        <div
          style={{
            width: 36,
            height: 36,
            background: "rgba(200,255,0,0.1)",
            color: "#C8FF00",
            fontWeight: 700,
            borderRadius: 6,
            fontFamily: "var(--font-mono)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            flexShrink: 0,
            letterSpacing: "-0.02em",
          }}
        >
          SNS
        </div>
        <div>
          <p style={{ fontSize: 15, fontWeight: 500, color: "var(--text)", marginBottom: 2 }}>
            SNS College of Engineering
          </p>
          <p style={{ fontSize: 12, color: "var(--muted)" }}>
            Autonomous Institution · Affiliated to Anna University
          </p>
        </div>
      </div>

      {/* Details grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px 24px",
          marginBottom: 16,
        }}
      >
        <div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", display: "block" }}>Degree</span>
          <p style={{ fontSize: 12, color: "var(--text)", marginTop: 2 }}>B.E. Computer Science and Design</p>
        </div>
        <div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", display: "block" }}>Duration</span>
          <p style={{ fontSize: 12, color: "var(--text)", marginTop: 2 }}>2023 – 2027</p>
        </div>
        <div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", display: "block" }}>CGPA</span>
          <p style={{ fontSize: 12, color: "#C8FF00", marginTop: 2, fontWeight: 600 }}>8.45</p>
        </div>
        <div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", display: "block" }}>Location</span>
          <p style={{ fontSize: 12, color: "var(--text)", marginTop: 2 }}>Coimbatore, Tamil Nadu, India</p>
        </div>
        <div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--muted)", display: "block" }}>Reg. No</span>
          <p style={{ fontSize: 12, color: "var(--text)", marginTop: 2 }}>713323CD055</p>
        </div>
      </div>

      {/* Semester GPA chart */}
      <div style={{ marginBottom: 16 }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "var(--muted)",
            display: "block",
            marginBottom: 10,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Semester GPA
        </span>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {semesterGPA.map((item, idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--muted)",
                  width: 20,
                  flexShrink: 0,
                  textAlign: "right",
                }}
              >
                S{idx + 1}
              </span>
              <div
                style={{
                  flex: 1,
                  background: "#1A1A1A",
                  height: 4,
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: isOpen ? `${(item.gpa / 10) * 100}%` : 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: "easeOut" }}
                  style={{
                    height: "100%",
                    background: "rgba(200,255,0,0.7)",
                    borderRadius: 2,
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--muted)",
                  width: 32,
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                {item.gpa.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Link chip */}
      <div style={{ display: "flex", gap: 8 }}>
        <a
          href="https://snsce.ac.in"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
          className="detail-link"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            border: "0.5px solid #252525",
            padding: "4px 12px",
            borderRadius: 4,
          }}
        >
          snsce.ac.in →
        </a>
      </div>
    </div>
  );
}

// ─── Single experience item ───────────────────────────────────────────────────
function ExpItem({
  exp,
  index,
  isActive,
  isLast,
  activeAbove,
}: {
  exp: (typeof experience)[0];
  index: number;
  isActive: boolean;
  isLast: boolean;
  activeAbove: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const hasMore = exp.bullets.length > VISIBLE_BULLETS;
  const visibleBullets = expanded ? exp.bullets : exp.bullets.slice(0, VISIBLE_BULLETS);
  const hiddenBullets = exp.bullets.slice(VISIBLE_BULLETS);

  const isSendiee = exp.company === "Sendiee";
  const isSNS = exp.company === "SNS College of Engineering";

  return (
    <div style={{ position: "relative", display: "flex", gap: 0 }}>
      {/* Left column: date + timeline */}
      <div className="hidden md:flex flex-col items-end" style={{ width: 140, flexShrink: 0, paddingRight: 24 }}>
        <span
          className="font-mono text-xs leading-relaxed text-right transition-colors duration-300"
          style={{
            color: isActive ? "var(--color-text-primary)" : "var(--color-text-secondary)",
            paddingTop: 2,
          }}
        >
          {exp.period}
        </span>
      </div>

      {/* Timeline connector column */}
      <div className="hidden md:flex flex-col items-center" style={{ width: 20, flexShrink: 0 }}>
        <motion.div
          animate={{
            background: isActive ? "var(--color-accent)" : "var(--color-text-secondary)",
            scale: isActive ? 1.3 : 1,
          }}
          transition={{ duration: 0.3 }}
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            marginTop: 4,
            flexShrink: 0,
            position: "relative",
            zIndex: 1,
          }}
        />
        {!isLast && (
          <div style={{ flex: 1, width: 1, background: "var(--color-border)", position: "relative", overflow: "hidden" }}>
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: activeAbove ? 1 : 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{
                position: "absolute",
                inset: 0,
                background: "var(--color-accent)",
                transformOrigin: "top",
              }}
            />
          </div>
        )}
      </div>

      {/* Right: content */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        style={{ flex: 1, paddingLeft: 24, paddingBottom: isLast ? 0 : 40 }}
      >
        {/* Clickable header: role + chevron toggle */}
        <button
          onClick={() => setDetailOpen((v) => !v)}
          data-cursor="hover"
          className="exp-toggle-btn"
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            width: "100%",
            background: "none",
            border: "none",
            padding: 0,
            marginBottom: 12,
            textAlign: "left",
            gap: 8,
          }}
        >
          <div style={{ flex: 1 }}>
            <h3
              className="text-sm font-medium transition-colors duration-300"
              style={{ color: isActive ? "var(--color-text-primary)" : "var(--color-text-secondary)" }}
            >
              {exp.role}
            </h3>

            <div className="relative inline-block mt-0.5">
              <span
                className="font-mono text-xs"
                style={{
                  color: "#C8FF00",
                  textDecoration: "underline",
                  textDecorationStyle: "dashed",
                  textDecorationColor: "rgba(200,255,0,0.4)",
                  textUnderlineOffset: 3,
                }}
              >
                {exp.company}
                {exp.location ? ` · ${exp.location}` : ""}
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 + 0.3 }}
                style={{
                  display: "block",
                  height: 1,
                  background: "var(--color-accent)",
                  transformOrigin: "left",
                  opacity: 0.4,
                }}
              />
            </div>

            <p className="md:hidden font-mono text-xs mt-0.5" style={{ color: "var(--color-text-secondary)" }}>
              {exp.period}
            </p>
          </div>

          {/* Chevron badge */}
          <motion.div
            animate={{ rotate: detailOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              marginTop: 2,
              width: 22,
              height: 22,
              borderRadius: 4,
              background: detailOpen ? "rgba(200,255,0,0.18)" : "rgba(200,255,0,0.08)",
              border: "0.5px solid rgba(200,255,0,0.35)",
            }}
          >
            <i className="ti ti-chevron-down" style={{ fontSize: 12, color: "#C8FF00" }} />
          </motion.div>
        </button>

        {/* Bullets */}
        <ul style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {visibleBullets.map((bullet, j) => (
            <li key={j} className="text-sm leading-relaxed flex gap-2" style={{ color: "var(--color-text-secondary)" }}>
              <span style={{ marginTop: 7, width: 4, height: 4, borderRadius: "50%", background: "var(--color-text-secondary)", flexShrink: 0 }} />
              {bullet}
            </li>
          ))}
        </ul>

        {/* Expandable hidden bullets */}
        {hasMore && (
          <>
            <AnimatePresence>
              {expanded && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ display: "flex", flexDirection: "column", gap: 8, overflow: "hidden", marginTop: 8 }}
                >
                  {hiddenBullets.map((bullet, j) => (
                    <li key={j} className="text-sm leading-relaxed flex gap-2" style={{ color: "var(--color-text-secondary)" }}>
                      <span style={{ marginTop: 7, width: 4, height: 4, borderRadius: "50%", background: "var(--color-text-secondary)", flexShrink: 0 }} />
                      {bullet}
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>

            <button
              onClick={() => setExpanded((v) => !v)}
              className="flex items-center gap-1 mt-3 font-mono text-[11px] transition-colors duration-200"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--color-accent)",
                padding: 0,
              }}
            >
              {expanded ? (
                <><ChevronUp size={12} /> Show less</>
              ) : (
                <><ChevronDown size={12} /> Show {hiddenBullets.length} more</>
              )}
            </button>
          </>
        )}

        {/* Company / institution detail panel */}
        <AnimatePresence>
          {detailOpen && (isSendiee || isSNS) && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ overflow: "hidden" }}
            >
              {isSendiee && <SendieeCard />}
              {isSNS && <SNSCard isOpen={detailOpen} />}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────
export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const yearMV = useMotionValue(getYearFromPeriod(experience[0].period));
  const yearSpring = useSpring(yearMV, { stiffness: 80, damping: 20 });
  const [displayYear, setDisplayYear] = useState(getYearFromPeriod(experience[0].period));

  useEffect(() => {
    const unsub = yearSpring.on("change", (v) => setDisplayYear(Math.round(v)));
    return unsub;
  }, [yearSpring]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(i);
            yearMV.set(getYearFromPeriod(experience[i].period));
          }
        },
        { rootMargin: "-30% 0px -50% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, [yearMV]);

  return (
    <section id="experience" className="py-20 max-w-5xl mx-auto px-6" ref={sectionRef}>
      <div className="flex items-start justify-between mb-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#C8FF00]"
        >
          Experience
        </motion.p>

        <span
          className="font-mono font-semibold hidden md:block"
          style={{
            fontSize: 32,
            color: "var(--color-accent)",
            opacity: 0.12,
            lineHeight: 1,
            userSelect: "none",
            letterSpacing: "-0.02em",
          }}
        >
          {displayYear}
        </span>
      </div>

      <div>
        {experience.map((exp, i) => (
          <div
            key={i}
            ref={(el) => { itemRefs.current[i] = el; }}
          >
            <ExpItem
              exp={exp}
              index={i}
              isActive={activeIndex === i}
              isLast={i === experience.length - 1}
              activeAbove={activeIndex === i}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
