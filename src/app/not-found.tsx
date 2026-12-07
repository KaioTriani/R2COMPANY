import { Button } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section data-brand="company" className="flex min-h-[90svh] items-center bg-bg text-fg">
      <div className="container-r2">
        <p className="eyebrow mb-6 text-accent">Erro 404</p>
        <h1 className="font-display text-[clamp(3rem,10vw,9rem)] font-bold uppercase leading-[0.86]">Cena não encontrada.</h1>
        <p className="mt-6 max-w-lg text-lg text-muted">A página que você procura saiu do roteiro. Volte para a R2 Company ou escolha uma das empresas do grupo.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Voltar para a R2 Company</Button>
          <Button href="/contato" variant="outline">Fale com a R2</Button>
        </div>
      </div>
    </section>
  );
}
