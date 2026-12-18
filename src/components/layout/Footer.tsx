"use client";

import { usePathname } from "next/navigation";
import { BRANDS, INSTAGRAM, LOGO_COLOR, NAV, SITE, SUB_BRANDS, brandFromPath, whatsappLink } from "@/content/site";
import { Logo } from "@/components/brand/Logo";
import { TLink } from "@/components/motion/Transition";
import { scrollToTarget } from "@/components/motion/SmoothScroll";

export function Footer() {
  const pathname = usePathname();
  const brand = brandFromPath(pathname);
  const year = 2026;
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg pb-24 pt-20 text-fg lg:pb-0">
      <div className="container-r2">
        <div className="grid gap-14 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <TLink href="/" aria-label="R2 Company, início" className="inline-block">
              <Logo brand="company" variant="h" className="h-9 md:h-10" color={brand === "creative" ? "#185CFF" : LOGO_COLOR.company} />
            </TLink>
            <p className="mt-8 max-w-md leading-relaxed text-muted">
              A R2 Company é um grupo criativo com três operações especializadas: R2 Wedding, R2 Sports e R2 Creative. Produção audiovisual,
              marketing esportivo e posicionamento de marca no mesmo ecossistema.
            </p>
            {brand !== "company" && (
              <p className="mt-6 text-sm text-muted">
                Você está no ambiente <strong className="text-fg">{BRANDS[brand].name}</strong>, uma empresa do grupo R2 Company.
              </p>
            )}
          </div>

          <nav aria-label="Navegação do rodapé" className="md:col-span-2">
            <p className="eyebrow mb-5 text-muted">Navegação</p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <TLink href={n.href} className="transition hover:text-accent">
                    {n.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="eyebrow mb-5 text-muted">Empresas</p>
            <ul className="space-y-4">
              {SUB_BRANDS.map((s) => (
                <li key={s}>
                  <TLink href={BRANDS[s].href} className="group block">
                    <span className="block transition group-hover:text-accent">{BRANDS[s].name}</span>
                    <span className="block text-xs text-muted">{BRANDS[s].descriptor}</span>
                  </TLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5 text-muted">Contato</p>
            <ul className="space-y-3">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition hover:text-accent">
                  WhatsApp · (83) 99181-6116
                </a>
              </li>
              <li>
                <a href={INSTAGRAM[brand].url} target="_blank" rel="noopener noreferrer" className="transition hover:text-accent">
                  Instagram · {INSTAGRAM[brand].handle}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="transition hover:text-accent">
                  {SITE.email}
                </a>
              </li>
              <li className="text-muted">{SITE.address ?? SITE.region}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* assinatura gigante */}
      <div className="container-r2 select-none" aria-hidden>
        <Logo brand={brand === "company" ? "company" : brand} variant="h" className="w-full opacity-[0.07]" />
      </div>

      <div className="container-r2 flex flex-col gap-4 border-t border-line py-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <p>© {year} R2 Company. Todos os direitos reservados.</p>
        <p>Preview comercial: textos, projetos, eventos, parceiros e depoimentos são demonstrativos.</p>
        <button onClick={() => scrollToTarget(0)} className="font-display uppercase tracking-[0.2em] transition hover:text-accent">
          Voltar ao topo ↑
        </button>
      </div>
    </footer>
  );
}
