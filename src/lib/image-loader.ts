"use client";

type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * Loader global do next/image.
 * Imagens do Unsplash são servidas já redimensionadas em WebP/AVIF pela CDN deles.
 * Arquivos locais (/media/...) passam direto: entregue-os já em WebP/AVIF.
 */
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const q = quality ?? 72;
    return `${src}?auto=format&fit=crop&w=${width}&q=${q}`;
  }
  return src;
}
