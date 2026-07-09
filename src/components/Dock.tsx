"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  type MotionValue,
} from "framer-motion";

const NAV_ITEMS = [
  { icon: "ti-home", label: "Home", id: "hero" },
  { icon: "ti-folder", label: "Work", id: "projects" },
  { icon: "ti-briefcase", label: "Experience", id: "experience" },
  { icon: "ti-tools", label: "Skills", id: "skills" },
  { icon: "ti-mail", label: "Contact", id: "contact" },
] as const;

function DockItem({
  icon,
  label,
  sectionId,
  mouseX,
  isActive,
}: {
  icon: string;
  label: string;
  sectionId: string;
  mouseX: MotionValue<number>;
  isActive: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return 500;
    return val - (bounds.left + bounds.width / 2);
  });

  const scaleRaw = useTransform(
    distance,
    [-Infinity, -150, 0, 150, Infinity],
    [1, 1, 1.5, 1, 1]
  );
  const scale = useSpring(scaleRaw, { stiffness: 300, damping: 20 });

  function scrollTo() {
    if (sectionId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Tooltip label */}
      <div style={{ position: "relative" }}>
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.15 }}
              style={{
                position: "absolute",
                bottom: "calc(100% + 10px)",
                left: "50%",
                transform: "translateX(-50%)",
                whiteSpace: "nowrap",
                fontFamily: "var(--font-geist-mono)",
                fontSize: 10,
                letterSpacing: "0.08em",
                color: "#EDEDED",
                background: "rgba(13,13,13,0.9)",
                border: "0.5px solid rgba(255,255,255,0.08)",
                padding: "4px 10px",
                borderRadius: 6,
                pointerEvents: "none",
                zIndex: 10,
              }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>

        <motion.button
          ref={ref}
          data-cursor="hover"
          style={{
            scale,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 48,
            height: 48,
            borderRadius: 12,
            background: hovered ? "rgba(200,255,0,0.08)" : "rgba(255,255,255,0.04)",
            border: `0.5px solid ${hovered ? "rgba(200,255,0,0.2)" : "transparent"}`,
            outline: "none",
            cursor: "none",
            transition: "background 0.15s, border-color 0.15s",
          }}
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          onClick={scrollTo}
          // mobile sizes via CSS class
          className="sm:w-12 sm:h-12"
        >
          <i
            className={`ti ${icon}`}
            style={{
              fontSize: 20,
              color: isActive || hovered ? "#C8FF00" : "#555555",
              transition: "color 0.15s",
              lineHeight: 1,
            }}
          />
        </motion.button>
      </div>

      {/* Active dot slot — always reserve space so items don't shift */}
      <div style={{ height: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {isActive && (
          <motion.div
            layoutId="active-dock-dot"
            layout
            transition={{ type: "spring", stiffness: 400, damping: 35 }}
            style={{
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "#C8FF00",
            }}
          />
        )}
      </div>
    </div>
  );
}

export default function Dock() {
  const mouseX = useMotionValue(Infinity);
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    const ids = ["hero", "projects", "experience", "skills", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry with the highest intersection ratio
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { threshold: [0.2, 0.5], rootMargin: "-10% 0px -10% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 28,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
      }}
    >
      {/* Available for work badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "rgba(200,255,0,0.06)",
          border: "0.5px solid rgba(200,255,0,0.25)",
          padding: "4px 14px",
          borderRadius: 100,
        }}
      >
        <motion.span
          animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            display: "inline-block",
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#C8FF00",
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: 10,
            color: "#C8FF00",
            letterSpacing: "0.04em",
          }}
        >
          Available for work
        </span>
      </div>

      {/* Dock pill */}
      <div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        style={{
          background: "rgba(13, 13, 13, 0.85)",
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          border: "0.5px solid rgba(255,255,255,0.08)",
          borderRadius: 20,
          padding: "10px 16px",
          display: "flex",
          alignItems: "flex-end",
          gap: 6,
        }}
      >
        {NAV_ITEMS.map((item) => (
          <DockItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            sectionId={item.id}
            mouseX={mouseX}
            isActive={activeSection === item.id}
          />
        ))}
      </div>
    </div>
  );
}
