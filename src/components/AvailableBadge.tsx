"use client";

export default function AvailableBadge() {
  return (
    <a
      href="#contact"
      className="hidden md:flex fixed bottom-6 right-6 items-center gap-2 bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)] font-mono text-xs px-3 py-2 rounded-[4px] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-secondary)] transition-all duration-200 z-40"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
      Available for work
    </a>
  );
}
