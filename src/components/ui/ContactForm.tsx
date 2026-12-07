"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState, type FormEvent } from "react";
import { BRANDS, SUB_BRANDS, whatsappLink, type SubBrandId } from "@/content/site";
import { Button } from "./primitives";

type Field = { name: string; label: string; type?: string; required?: boolean; options?: string[]; full?: boolean; textarea?: boolean };

/**
 * Formulário em MODO DEMONSTRATIVO: não existe backend conectado.
 * Ao enviar, nada é transmitido; o usuário vê um aviso claro e pode
 * seguir pelo WhatsApp com a mensagem já montada a partir do que preencheu.
 */
export function ContactForm({
  fields,
  defaultBrand,
  title = "Solicitar orçamento",
  brandSelect = true,
}: {
  fields?: Field[];
  defaultBrand?: SubBrandId;
  title?: string;
  brandSelect?: boolean;
}) {
  const id = useId();
  const [done, setDone] = useState<string | null>(null);
  const [brand, setBrand] = useState<SubBrandId>(defaultBrand ?? "creative");

  // permite links como /contato?marca=sports já abrirem com a operação certa
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get("marca");
    if (m && (SUB_BRANDS as string[]).includes(m)) queueMicrotask(() => setBrand(m as SubBrandId));
  }, []);

  const list: Field[] = fields ?? [
    { name: "nome", label: "Seu nome", required: true },
    { name: "email", label: "E-mail", type: "email", required: true },
    { name: "telefone", label: "WhatsApp", type: "tel" },
    { name: "empresa", label: "Empresa ou projeto" },
    { name: "mensagem", label: "Conte sobre o projeto", textarea: true, full: true, required: true },
  ];

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [`Olá, R2! Vim pelo site e quero falar com a ${BRANDS[brand].name}.`];
    list.forEach((f) => {
      const v = String(data.get(f.name) ?? "").trim();
      if (v) lines.push(`${f.label}: ${v}`);
    });
    setDone(whatsappLink(lines.join("\n")));
  };

  return (
    <div className="relative">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display text-xl uppercase tracking-wide">{title}</h3>
        <span className="inline-flex items-center gap-2 rounded-full border border-accent-2/60 px-3 py-1 font-display text-[10px] uppercase tracking-[0.2em] text-accent-2">
          <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-2" />
          Formulário em modo demonstrativo
        </span>
      </div>

      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-line bg-surface p-8"
            role="status"
          >
            <p className="font-display text-2xl uppercase">Nenhuma mensagem foi enviada.</p>
            <p className="mt-4 max-w-xl text-muted">
              Este formulário ainda não está conectado a um sistema de recebimento. Para falar com a equipe agora, continue pelo WhatsApp:
              a mensagem já vai preenchida com o que você escreveu.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={done} external>
                Continuar no WhatsApp
              </Button>
              <Button variant="outline" onClick={() => setDone(null)} icon="↺">
                Editar dados
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-x-8 gap-y-2 md:grid-cols-2">
            {brandSelect && (
              <fieldset className="md:col-span-2 mb-6">
                <legend className="eyebrow mb-4 text-muted">Com qual operação você quer falar?</legend>
                <div className="flex flex-wrap gap-2">
                  {SUB_BRANDS.map((s) => (
                    <label key={s} className={`cursor-pointer rounded-full border px-5 py-3 font-display text-xs uppercase tracking-[0.18em] transition ${brand === s ? "border-accent bg-accent text-on-accent" : "border-line hover:border-fg"}`}>
                      <input type="radio" name="marca" value={s} checked={brand === s} onChange={() => setBrand(s)} className="sr-only" />
                      {BRANDS[s].name}
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {list.map((f) => (
              <div key={f.name} className={`group relative ${f.full || f.textarea ? "md:col-span-2" : ""}`}>
                <label htmlFor={`${id}-${f.name}`} className="eyebrow block pt-4 text-muted transition group-focus-within:text-accent">
                  {f.label}
                  {f.required && <span aria-hidden> *</span>}
                </label>
                {f.options ? (
                  <select id={`${id}-${f.name}`} name={f.name} required={f.required} className="w-full border-b border-line bg-transparent py-3 text-lg outline-none transition focus:border-accent [&>option]:text-black" defaultValue="">
                    <option value="" disabled>
                      Selecione
                    </option>
                    {f.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : f.textarea ? (
                  <textarea id={`${id}-${f.name}`} name={f.name} required={f.required} rows={4} className="w-full resize-none border-b border-line bg-transparent py-3 text-lg outline-none transition focus:border-accent" />
                ) : (
                  <input id={`${id}-${f.name}`} name={f.name} type={f.type ?? "text"} required={f.required} className="w-full border-b border-line bg-transparent py-3 text-lg outline-none transition focus:border-accent" />
                )}
              </div>
            ))}
            <div className="mt-8 flex flex-wrap items-center gap-6 md:col-span-2">
              <Button type="submit">Enviar solicitação</Button>
              <p className="max-w-sm text-xs text-muted">Modo demonstrativo: ao enviar, nenhum dado sai do seu navegador. Você poderá seguir pelo WhatsApp.</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
