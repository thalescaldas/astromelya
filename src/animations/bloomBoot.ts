import type { AnimationConfig } from "@/config/evolution";

export const BLOOM_STORAGE_KEY = "astromelya:bloom-seen";

/**
 * Script síncrono injetado no <head>. Decide, antes da primeira pintura, se o
 * florescimento de Genesis será exibido — evitando que a flor completa apareça
 * e depois seja substituída pelo vídeo. Marca `<html data-bloom="play">`.
 *
 * - Somente na Home, uma vez por sessão (`?intro` força a reprodução).
 * - Nunca com `prefers-reduced-motion: reduce`.
 */
export function createBloomBootScript(bloom: AnimationConfig["bloom"]): string {
  if (!bloom.enabled) return "";
  return `(function(){try{
var d=document.documentElement;
if(location.pathname!=="/")return;
if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var force=new URLSearchParams(location.search).has("intro");
if(!force&&${bloom.oncePerSession ? "true" : "false"}&&sessionStorage.getItem(${JSON.stringify(BLOOM_STORAGE_KEY)}))return;
d.setAttribute("data-bloom","play");
}catch(e){}})();`;
}

/**
 * Mesma decisão do script de boot, para quando a Home é aberta por navegação no
 * cliente (menu, The Passage): o script do <head> só roda em carregamentos
 * completos. Chamado antes da pintura (useLayoutEffect).
 */
export function shouldPlayBloom(oncePerSession: boolean): boolean {
  try {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
    return !(oncePerSession && sessionStorage.getItem(BLOOM_STORAGE_KEY));
  } catch {
    return false;
  }
}
