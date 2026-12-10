"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { lockScroll } from "./SmoothScroll";

const KEY = "r2-preloaded";

/**
 * Preloader de entrada. Roda só na primeira visita da sessão.
 * O contador acompanha o carregamento real (fontes + documento),
 * com uma duração mínima curta para a animação de construção do símbolo.
 */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sessionStorage.getItem(KEY) || reduce) {
      document.documentElement.dataset.loaded = "1";
      queueMicrotask(() => setShow(false));
      return;
    }
    lockScroll(true);
    let target = 30;
    let current = 0;
    let raf = 0;
    const start = performance.now();
    const MIN = 1700;

    const done = () => (target = 100);
    const ready = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      document.readyState === "complete" ? Promise.resolve() : new Promise((r) => window.addEventListener("load", r, { once: true })),
    ]);
    ready.then(done);
    const fallback = setTimeout(done, 4000);

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      setPct(100);
      setTimeout(() => {
        sessionStorage.setItem(KEY, "1");
        setShow(false);
        lockScroll(false);
        document.documentElement.dataset.loaded = "1";
        window.dispatchEvent(new Event("r2:loaded"));
      }, 350);
    };
    // rede de segurança: abas em segundo plano limitam o requestAnimationFrame
    const safety = setTimeout(finish, 6000);

    let last = start;
    const tick = (t: number) => {
      const dt = Math.min(100, t - last);
      last = t;
      const elapsed = t - start;
      const timeCap = Math.min(100, (elapsed / MIN) * 100);
      if (target < 100) target = Math.min(90, target + dt * 0.015);
      const goal = Math.min(target, timeCap);
      current += (goal - current) * Math.min(1, dt * 0.008);
      setPct(Math.round(current));
      if (goal >= 100 && current > 98.5) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
      clearTimeout(safety);
    };
  }, []);

  const p = pct / 100;
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          className="preloader fixed inset-0 z-[100] flex items-center justify-center bg-[#04060D] text-white"
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-label="Carregando R2 Company"
        >
          {/* linhas de grade em expansão */}
          <motion.div
            className="absolute inset-x-0 top-1/2 h-px bg-[#185CFF]/40"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="absolute inset-y-0 left-1/2 w-px bg-[#185CFF]/25"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          />

          <div className="relative flex flex-col items-center">
            {/* construção do logo: fatias reveladas em sequência */}
            <div className="relative w-[min(46vw,210px)]">
              <Logo brand="company" variant="stack" className="w-full opacity-[0.08]" color="#185CFF" />
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0"
                  initial={{ clipPath: `inset(${i * 25}% 100% ${100 - (i + 1) * 25}% 0%)` }}
                  animate={{ clipPath: `inset(${i * 25}% 0% ${100 - (i + 1) * 25}% 0%)` }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 + i * 0.16 }}
                >
                  <Logo brand="company" variant="stack" className="w-full" color="#185CFF" />
                </motion.div>
              ))}
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: p > 0.92 ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              >
                <Logo brand="company" variant="stack" className="w-full" color="#FFFFFF" />
              </motion.div>
            </div>
          </div>

          <div className="absolute bottom-8 left-0 right-0 container-r2 flex items-end justify-between font-display">
            <span className="eyebrow text-white/50">Wedding · Sports · Creative</span>
            <span className="text-[clamp(3rem,9vw,7rem)] leading-none tabular-nums tracking-tight">
              {String(pct).padStart(3, "0")}
              <span className="text-[#185CFF]">%</span>
            </span>
          </div>
          <div className="absolute bottom-0 left-0 h-[3px] bg-[#185CFF]" style={{ width: `${pct}%` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
