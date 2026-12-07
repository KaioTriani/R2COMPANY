"use client";

import Lenis from "lenis";
import { useEffect } from "react";

let lenisInstance: Lenis | null = null;
export const getLenis = () => lenisInstance;

/** Bloqueia/libera o scroll (modais, menu, transições). */
export function lockScroll(lock: boolean) {
  if (lenisInstance) {
    if (lock) lenisInstance.stop();
    else lenisInstance.start();
  }
  document.documentElement.style.overflow = lock ? "hidden" : "";
}

export function scrollToTarget(target: string | number, immediate = false) {
  if (lenisInstance) lenisInstance.scrollTo(target as never, { immediate, offset: 0, duration: 1.4 });
  else if (typeof target === "number") window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
  else document.querySelector(target)?.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
}

export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || touch) return; // rolagem nativa no mobile e para quem prefere menos movimento
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, autoRaf: true });
    lenisInstance = lenis;
    Object.assign(window, { __r2lenis: lenis }); // útil para depuração
    return () => {
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
  return null;
}
