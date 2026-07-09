"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "hover" | "text";

export default function Cursor() {
  const [mounted, setMounted] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [dotPos, setDotPos] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [clicking, setClicking] = useState(false);

  // Spring ring position
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);
  const springX = useSpring(ringX, { stiffness: 120, damping: 18, mass: 0.8 });
  const springY = useSpring(ringY, { stiffness: 120, damping: 18, mass: 0.8 });

  useEffect(() => {
    setMounted(true);
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);

    const onMove = (e: MouseEvent) => {
      setDotPos({ x: e.clientX, y: e.clientY });
      ringX.set(e.clientX - 16);
      ringY.set(e.clientY - 16);

      // Detect cursor state from element under pointer
      const target = e.target as Element;
      const hoverEl = target.closest("[data-cursor='hover']");
      const textEl = target.closest("[data-cursor='text']");
      if (hoverEl) setCursorState("hover");
      else if (textEl) setCursorState("text");
      else setCursorState("default");
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
    };
  }, [ringX, ringY]);

  if (!mounted || isTouch) return null;

  const isHover = cursorState === "hover";
  const isText = cursorState === "text";

  // Dot dimensions shift for text cursor state
  const dotW = isText ? 2 : 5;
  const dotH = isText ? 20 : 5;
  const dotOffsetX = dotPos.x - dotW / 2;
  const dotOffsetY = dotPos.y - dotH / 2;

  // Ring scale
  let ringScale = 1;
  if (isText) ringScale = 0;
  else if (isHover) ringScale = 1.8;
  else if (clicking) ringScale = 0.8;

  return (
    <>
      {/* Layer 2 — trailing ring */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: springX,
          y: springY,
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: `1.5px solid ${isHover ? "rgba(200,255,0,0.8)" : "rgba(200,255,0,0.5)"}`,
          background: isHover ? "rgba(200,255,0,0.04)" : "transparent",
          pointerEvents: "none",
          zIndex: 9998,
        }}
        animate={{ scale: ringScale }}
        transition={{ duration: clicking ? 0.1 : 0.2, ease: "easeOut" }}
      />

      {/* Layer 1 — sharp dot */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          transform: `translate(${dotOffsetX}px, ${dotOffsetY}px)`,
          width: dotW,
          height: dotH,
          borderRadius: isText ? 1 : "50%",
          background: "#C8FF00",
          mixBlendMode: "difference",
          opacity: isHover ? 0 : 1,
          pointerEvents: "none",
          zIndex: 9999,
          transition: "opacity 0.15s, width 0.15s, height 0.15s, border-radius 0.15s",
        }}
      />
    </>
  );
}
