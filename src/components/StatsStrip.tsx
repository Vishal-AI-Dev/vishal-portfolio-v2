"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { semesterGPA, hackathonPrizes } from "@/lib/data";

// ─── counter hook ─────────────────────────────────────────────────────────────
function useCountUp(target: number, decimals: number, durationMs: number, active: boolean) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setValue(parseFloat((eased * target).toFixed(decimals)));
      if (t < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [active, target, decimals, durationMs]);

  return value;
}

// ─── rank badge styles ────────────────────────────────────────────────────────
function rankStyle(rank: string) {
  if (rank === "1st") return { color: "#e8ff8b", background: "rgba(200,255,0,0.1)" };
  if (rank === "2nd") return { color: "#ededed", background: "rgba(255,255,255,0.06)" };
  return { color: "#888888", background: "transparent" };
}

// ─── CGPA popup ───────────────────────────────────────────────────────────────
function CGPAPopup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
      style={{
        position: "absolute",
        bottom: "calc(100% + 12px)",
        left: 0,
        background: "#111111",
        border: "0.5px solid #252525",
        borderRadius: 8,
        padding: "20px 24px",
        minWidth: 300,
        zIndex: 50,
        boxShadow: "0 24px 48px rgba(0,0,0,0.6)",
      }}
    >
      {/* caret */}
      <span style={{
        position: "absolute",
        bottom: -5,
        left: 20,
        width: 0,
        height: 0,
        borderLeft: "5px solid transparent",
        borderRight: "5px solid transparent",
        borderTop: "5px solid #111111",
      }} />

      <p style={{
        fontFamily: "var(--font-mono, monospace)",
        fontSize: 10,
        color: "var(--color-text-secondary)",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        marginBottom: 16,
      }}>
        Semester Breakdown
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {semesterGPA.map((s) => {
          const gpaColor = s.gpa >= 8.5
            ? "var(--color-accent)"
            : s.gpa >= 8.0
            ? "var(--color-text-primary)"
            : "var(--color-text-secondary)";
          return (
            <div key={s.sem}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, color: "var(--color-text-primary)" }}>{s.sem}</span>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 11, color: "var(--color-text-secondary)" }}>
                    {s.period}
                  </span>
                  <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 13, color: gpaColor, fontWeight: 500 }}>
                    {s.gpa.toFixed(2)}
                  </span>
                </div>
              </div>
              <div style={{ height: 2, borderRadius: 1, background: "#252525", overflow: "hidden" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(s.gpa / 10) * 100}%` }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
                  style={{ height: "100%", borderRadius: 1, background: "rgba(255,255,255,0.8)" }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: 16,
        paddingTop: 12,
        borderTop: "0.5px solid #252525",
      }}>
        <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Current CGPA</span>
        <span style={{
          fontFamily: "var(--font-mono, monospace)",
          fontSize: 13,
          color: "var(--color-accent)",
          fontWeight: 600,
        }}>8.45</span>
      </div>
    </motion.div>
  );
}

// ─── Prizes popup ─────────────────────────────────────────────────────────────
function PrizesPopup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
      style={{
        position: "absolute",
        bottom: "calc(100% + 12px)",
        left: 0,
        background: "#111111",
        border: "0.5px solid #252525",
        borderRadius: 8,
        padding: "20px 24px",
        minWidth: 340,
        zIndex: 50,
        boxShadow: "0 24px 48px rgba(0,0,0,0.6)",
      }}
    >
      {/* caret */}
      <span style={{
        position: "absolute",
        bottom: -5,
        left: 20,
        width: 0,
        height: 0,
        borderLeft: "5px solid transparent",
        borderRight: "5px solid transparent",
        borderTop: "5px solid #111111",
      }} />

      <p style={{
        fontFamily: "var(--font-mono, monospace)",
        fontSize: 10,
        color: "var(--color-text-secondary)",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        marginBottom: 16,
      }}>
        Hackathon Record
      </p>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {hackathonPrizes.map((h, i) => {
          const rs = rankStyle(h.rank);
          return (
            <div key={i}>
              {i > 0 && (
                <div style={{ height: "0.5px", background: "#252525", margin: "12px 0" }} />
              )}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <span style={{
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: 11,
                  color: rs.color,
                  background: rs.background,
                  padding: "2px 8px",
                  borderRadius: 3,
                  whiteSpace: "nowrap",
                  marginTop: 1,
                  flexShrink: 0,
                }}>
                  {h.rank}
                </span>
                <div>
                  <p style={{ fontSize: 13, color: "var(--color-text-primary)", fontWeight: 500, marginBottom: 2 }}>
                    {h.event}
                  </p>
                  <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 11, color: "var(--color-text-secondary)", marginBottom: 2 }}>
                    {h.host} · {h.date}
                  </p>
                  <p style={{ fontSize: 12, color: "var(--color-text-secondary)", fontStyle: "italic" }}>
                    {h.project}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function StatsStrip({ inView }: { inView: boolean }) {
  const cgpa = useCountUp(8.45, 2, 1200, inView);
  const prizes = useCountUp(5, 0, 800, inView);

  const [showCGPA, setShowCGPA] = useState(false);
  const [showPrizes, setShowPrizes] = useState(false);

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      borderTop: "0.5px solid var(--color-border)",
      marginTop: 32,
    }}>
      {/* CGPA stat */}
      <div
        style={{ position: "relative", padding: "20px 0", paddingRight: 24, borderRight: "0.5px solid var(--color-border)", cursor: "default" }}
        onMouseEnter={() => setShowCGPA(true)}
        onMouseLeave={() => setShowCGPA(false)}
      >
        <AnimatePresence>{showCGPA && <CGPAPopup />}</AnimatePresence>
        <p style={{
          fontFamily: "var(--font-mono, monospace)",
          fontSize: 10,
          color: "var(--color-text-secondary)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: 6,
        }}>
          CGPA
        </p>
        <p style={{
          fontFamily: "var(--font-mono, monospace)",
          fontSize: 32,
          fontWeight: 600,
          color: "#C8FF00",
          lineHeight: 1,
          marginBottom: 4,
        }}>
          {cgpa.toFixed(2)}
        </p>
        <p style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
          SNS College of Engineering
        </p>
      </div>

      {/* Prizes stat */}
      <div
        style={{ position: "relative", padding: "20px 0", paddingLeft: 24, cursor: "default" }}
        onMouseEnter={() => setShowPrizes(true)}
        onMouseLeave={() => setShowPrizes(false)}
      >
        <AnimatePresence>{showPrizes && <PrizesPopup />}</AnimatePresence>
        <p style={{
          fontFamily: "var(--font-mono, monospace)",
          fontSize: 10,
          color: "var(--color-text-secondary)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: 6,
        }}>
          Competition Prizes
        </p>
        <p style={{
          fontFamily: "var(--font-mono, monospace)",
          fontSize: 32,
          fontWeight: 600,
          color: "#C8FF00",
          lineHeight: 1,
          marginBottom: 4,
        }}>
          {Math.round(prizes)}×
        </p>
        <p style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
          Across hackathons & presentations
        </p>
      </div>
    </div>
  );
}
