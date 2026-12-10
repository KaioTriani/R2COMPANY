"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/lib/hooks";

type Mode = "default" | "link" | "image" | "play" | "drag" | "text";

/**
 * Cursor personalizado (apenas desktop com mouse).
 * A seta nativa do sistema continua visível, então o ponteiro responde sem atraso;
 * o círculo e o rótulo só aparecem sobre links, imagens e vídeos.
 * Estados controlados por data-cursor="link|image|play|drag|view" nos elementos.
 * Links e botões viram "link" automaticamente.
 */
export function Cursor() {
  const enabled = useMediaQuery("(pointer: fine) and (hover: hover)");
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 1400, damping: 60, mass: 0.25 });
  const sy = useSpring(y, { stiffness: 1400, damping: 60, mass: 0.25 });

  useEffect(() => {
    if (!enabled) return;

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor], a, button, input, textarea, select, label");
      if (!el) {
        setMode("default");
        setLabel("");
        return;
      }
      const c = el.dataset.cursor;
      if (c === "play") { setMode("play"); setLabel(el.dataset.cursorLabel ?? "Play"); }
      else if (c === "drag") { setMode("drag"); setLabel(el.dataset.cursorLabel ?? "Drag"); }
      else if (c === "image" || c === "view") { setMode("image"); setLabel(el.dataset.cursorLabel ?? "Ver"); }
      else if (el.matches("input, textarea, select")) { setMode("text"); setLabel(""); }
      else { setMode("link"); setLabel(""); }
    };
    const leave = () => setHidden(true);
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", d);
    window.addEventListener("pointerup", u);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", d);
      window.removeEventListener("pointerup", u);
    };
  }, [x, y, enabled]);

  if (!enabled) return null;

  const size = mode === "default" || mode === "text" ? 0 : mode === "link" ? 56 : 96;
  const filled = mode === "image" || mode === "play" || mode === "drag";

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[120] flex items-center justify-center rounded-full font-display text-[11px] uppercase tracking-[0.2em]"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: size,
          height: size,
          opacity: hidden || mode === "default" || mode === "text" ? 0 : 1,
          scale: down ? 0.85 : 1,
          backgroundColor: filled ? "var(--accent)" : mode === "link" ? "rgba(0,0,0,0)" : "var(--accent)",
          borderWidth: mode === "link" ? 1.5 : 0,
          borderRadius: mode === "text" ? 2 : 999,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 34 }}
      >
        <div className="absolute inset-0 rounded-full border-[var(--accent)]" style={{ borderWidth: mode === "link" ? 1.5 : 0, borderStyle: "solid" }} />
        {filled && (
          <span className="relative flex items-center gap-1.5 text-[var(--on-accent)]">
            {mode === "play" && (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                <path d="M2 1l9 5-9 5z" fill="currentColor" />
              </svg>
            )}
            {mode === "drag" && <span aria-hidden>←</span>}
            {label}
            {mode === "drag" && <span aria-hidden>→</span>}
          </span>
        )}
      </motion.div>
    </>
  );
}
