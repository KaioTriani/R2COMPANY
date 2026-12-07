"use client";

import { useSyncExternalStore } from "react";

/** Media query reativa e segura para SSR (false no servidor). */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

const noop = () => () => {};
/** true só depois da hidratação (para portais e APIs do navegador). */
export function useIsClient() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

/** Lê o marcador de "site carregado" (preloader concluído) no <html>. */
export function useLoadedFlag() {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("r2:loaded", cb);
      const obs = new MutationObserver(cb);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-loaded"] });
      return () => {
        window.removeEventListener("r2:loaded", cb);
        obs.disconnect();
      };
    },
    () => !!document.documentElement.dataset.loaded,
    () => false,
  );
}
