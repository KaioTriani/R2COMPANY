import { BRANDS, type BrandId } from "@/content/site";

type Props = {
  brand: BrandId;
  variant?: "stack" | "h";
  className?: string;
  /** cor do logo; padrão: herda currentColor */
  color?: string;
  title?: string;
};

/**
 * Logos oficiais extraídos em vetor do manual de rebranding.
 * Renderizados como máscara para poder assumir qualquer cor da paleta
 * sem alterar proporção ou desenho.
 */
export function Logo({ brand, variant = "h", className = "", color, title }: Props) {
  const b = BRANDS[brand];
  const src = variant === "h" ? b.logo.horizontal : b.logo.stack;
  const ratio = variant === "h" ? b.logo.ratioH : b.logo.ratioStack;
  return (
    <span
      role="img"
      aria-label={title ?? b.name}
      className={`inline-block shrink-0 ${className}`}
      style={{
        aspectRatio: String(ratio),
        backgroundColor: color ?? "currentColor",
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}

/** Apenas o símbolo R2 (sem nome), recortado do logo empilhado. */
export function R2Symbol({ className = "", color }: { className?: string; color?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 ${className}`}
      style={{
        aspectRatio: String(204.24 / 136),
        backgroundColor: color ?? "currentColor",
        WebkitMaskImage: "url(/brand/symbol-mono.svg)",
        maskImage: "url(/brand/symbol-mono.svg)",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}
