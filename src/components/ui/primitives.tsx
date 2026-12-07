"use client";

import Image, { type ImageProps } from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, useState, type ReactNode, type MouseEvent } from "react";
import { useLoadedFlag } from "@/lib/hooks";
import { TLink } from "@/components/motion/Transition";

/** true depois que o preloader termina (ou imediatamente em navegações internas). */
export function useLoaded() {
  return useLoadedFlag();
}

/** Elemento magnético: acompanha levemente o cursor. */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const move = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} onMouseMove={move} onMouseLeave={reset} style={{ x: sx, y: sy }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

type BtnProps = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  type?: "button" | "submit";
  icon?: ReactNode;
  ariaLabel?: string;
};

/** Botão padrão do sistema: magnético, com preenchimento animado. */
export function Button({ children, href, external, onClick, variant = "solid", className = "", type = "button", icon, ariaLabel }: BtnProps) {
  const base =
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-4 font-display text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 isolate";
  const styles = {
    solid: "bg-accent text-on-accent",
    outline: "border border-[color-mix(in_srgb,var(--fg)_30%,transparent)] text-fg hover:text-on-accent",
    ghost: "text-fg px-0 py-2 rounded-none",
  }[variant];
  const inner = (
    <>
      {variant !== "ghost" && (
        <span
          aria-hidden
          className={`absolute inset-0 -z-10 translate-y-[101%] rounded-full transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)] group-hover:translate-y-0 ${variant === "solid" ? "bg-fg" : "bg-accent"}`}
        />
      )}
      <span className={`relative ${variant === "solid" ? "transition-colors duration-500 group-hover:text-bg" : ""}`}>{children}</span>
      <span aria-hidden className={`relative transition-transform duration-500 group-hover:translate-x-1 ${variant === "solid" ? "group-hover:text-bg" : ""}`}>
        {icon ?? "→"}
      </span>
      {variant === "ghost" && (
        <span aria-hidden className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
      )}
    </>
  );
  const cls = `${base} ${styles} ${className}`;
  let el: ReactNode;
  if (href && external) {
    el = (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  } else if (href) {
    el = (
      <TLink href={href} className={cls} aria-label={ariaLabel}>
        {inner}
      </TLink>
    );
  } else {
    el = (
      <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel}>
        {inner}
      </button>
    );
  }
  return variant === "ghost" ? <>{el}</> : <Magnetic strength={0.25}>{el}</Magnetic>;
}

/** Selo discreto para conteúdo demonstrativo. */
export function DemoNote({ children = "Conteúdo demonstrativo", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-display text-[10px] uppercase tracking-[0.22em] text-muted ${className}`}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-2" />
      {children}
    </span>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  children,
  className = "",
  align = "left",
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <header className={`${align === "center" ? "text-center mx-auto" : ""} max-w-5xl ${className}`}>
      <p className={`eyebrow mb-6 flex items-center gap-3 text-accent ${align === "center" ? "justify-center" : ""}`}>
        {index && <span className="text-muted">{index}</span>}
        <span aria-hidden className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2 className="font-display text-[clamp(2rem,5.2vw,4.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.02em]">{title}</h2>
      {children && <div className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-muted">{children}</div>}
    </header>
  );
}

export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1">
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.id)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 font-display text-[0.72rem] uppercase tracking-[0.2em] transition-colors duration-300 ${
              active ? "text-on-accent" : "text-muted hover:text-fg"
            }`}
          >
            {active && (
              <motion.span layoutId={`pill-${label}`} className="absolute inset-0 -z-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** next/image com placeholder elegante enquanto carrega. */
export function Img({ className = "", ...props }: ImageProps & { className?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <Image
      {...props}
      alt={props.alt}
      ref={(el) => {
        if (el?.complete && el.naturalWidth > 0 && !ok) setOk(true);
      }}
      onLoad={() => setOk(true)}
      className={`object-cover transition-[opacity,filter,transform] duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] ${ok ? "opacity-100 blur-0" : "opacity-0 blur-md"} ${className}`}
    />
  );
}
