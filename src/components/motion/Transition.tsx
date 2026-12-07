"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { animate, motion, useReducedMotion } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { BRANDS, brandFromPath, type BrandId } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { getLenis, scrollToTarget } from "./SmoothScroll";

type Ctx = { navigate: (href: string) => void; busy: boolean };
const TransitionCtx = createContext<Ctx>({ navigate: () => {}, busy: false });
export const usePageTransition = () => useContext(TransitionCtx);

/** Cores das colunas da cortina para cada ambiente. */
const CURTAIN: Record<BrandId, string[]> = {
  company: ["#185CFF", "#04060D", "#04060D", "#04060D", "#3154BA"],
  weeding: ["#C99A5B", "#08225F", "#061A4A", "#08225F", "#C99A5B"],
  sports: ["#C1FF72", "#05070C", "#05070C", "#05070C", "#FF6200"],
  creative: ["#185CFF", "#F4F5F8", "#F4F5F8", "#F4F5F8", "#5688FF"],
};

const COLS = 5;

/**
 * Transição coreografada entre páginas.
 * Ao trocar de ambiente, uma cortina com as cores da marca de destino
 * cobre a tela, o logo de destino aparece e a nova página é revelada.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [busy, setBusy] = useState(false);
  const [target, setTarget] = useState<BrandId>("company");
  const [crossBrand, setCrossBrand] = useState(false);
  const colsRef = useRef<(HTMLDivElement | null)[]>([]);
  const logoRef = useRef<HTMLDivElement>(null);
  const pending = useRef<string | null>(null);
  const resolveArrival = useRef<(() => void) | null>(null);

  // sincroniza a identidade global (fundo, cursor, header) com a rota
  useEffect(() => {
    document.documentElement.dataset.brand = brandFromPath(pathname);
    if (pending.current !== null && resolveArrival.current) {
      resolveArrival.current();
    }
  }, [pathname]);

  const navigate = useCallback(
    async (href: string) => {
      const [path, hash] = href.split("#");
      const destPath = path || pathname;
      if (destPath === pathname) {
        if (hash) scrollToTarget(`#${hash}`);
        else scrollToTarget(0);
        return;
      }
      if (busy) return;
      const from = brandFromPath(pathname);
      const to = brandFromPath(destPath);
      if (reduce) {
        router.push(href);
        return;
      }
      setBusy(true);
      setTarget(to);
      const isCross = from !== to;
      setCrossBrand(isCross);
      pending.current = href;
      getLenis()?.stop();

      // espera o React montar as cores de destino
      await new Promise((r) => requestAnimationFrame(() => r(null)));
      const cols = colsRef.current.filter(Boolean) as HTMLDivElement[];
      cols.forEach((c) => (c.style.transformOrigin = "bottom"));
      await Promise.all(
        cols.map((c, i) =>
          animate(c, { scaleY: [0, 1] }, { duration: 0.7, delay: i * 0.055, ease: [0.76, 0, 0.24, 1] }),
        ),
      );
      if (isCross && logoRef.current) {
        animate(logoRef.current, { opacity: [0, 1], y: [24, 0], filter: ["blur(8px)", "blur(0px)"] }, { duration: 0.55, ease: [0.16, 1, 0.3, 1] });
      }

      const arrived = new Promise<void>((res) => (resolveArrival.current = res));
      router.push(href);
      await Promise.race([arrived, new Promise((r) => setTimeout(r, 2500))]);
      window.scrollTo(0, 0);
      getLenis()?.scrollTo(0, { immediate: true });
      if (isCross) await new Promise((r) => setTimeout(r, 380));
      if (hash) setTimeout(() => scrollToTarget(`#${hash}`, true), 50);

      if (logoRef.current) animate(logoRef.current, { opacity: 0, y: -16 }, { duration: 0.35 });
      cols.forEach((c) => (c.style.transformOrigin = "top"));
      await Promise.all(
        cols.map((c, i) =>
          animate(c, { scaleY: [1, 0] }, { duration: 0.75, delay: 0.08 + i * 0.05, ease: [0.76, 0, 0.24, 1] }),
        ),
      );
      pending.current = null;
      resolveArrival.current = null;
      getLenis()?.start();
      setBusy(false);
    },
    [busy, pathname, reduce, router],
  );

  const palette = CURTAIN[target];
  const logoColor = target === "creative" ? "#185CFF" : target === "sports" ? "#C1FF72" : target === "weeding" ? "#C99A5B" : "#FFFFFF";

  return (
    <TransitionCtx.Provider value={{ navigate, busy }}>
      {children}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] flex" style={{ pointerEvents: busy ? "auto" : "none" }}>
        {Array.from({ length: COLS }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              colsRef.current[i] = el;
            }}
            className="h-full flex-1 -mx-px"
            style={{
              transform: "scaleY(0)",
              background: crossBrand ? palette[i] : BRANDS[target].theme.bg,
            }}
          />
        ))}
        <div ref={logoRef} className="absolute inset-0 flex items-center justify-center opacity-0">
          <div className="flex flex-col items-center gap-5">
            <Logo brand={target} variant="h" className="w-[min(54vw,420px)]" color={logoColor} />
            <span className="eyebrow" style={{ color: logoColor, opacity: 0.7 }}>
              {BRANDS[target].descriptor}
            </span>
          </div>
        </div>
      </div>
    </TransitionCtx.Provider>
  );
}

type TLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode };

/** Link interno com transição de página. */
export function TLink({ href, children, onClick, ...rest }: TLinkProps) {
  const { navigate } = usePageTransition();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };
  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}

export const MotionDiv = motion.div;
