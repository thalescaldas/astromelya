"use client";

import { useEffect, useLayoutEffect } from "react";
import { runBloom } from "@/animations/bloom";
import { shouldPlayBloom } from "@/animations/bloomBoot";
import { getActivePhase } from "@/config/evolution";

interface FlowerBloomProps {
  src: string;
  ratio: number;
}

/**
 * Ativa o florescimento quando `<html data-bloom="play">` está marcado.
 *
 * Em carregamentos completos, o script de boot marca antes da primeira pintura.
 * Na navegação pelo cliente (menu), a marcação acontece aqui, antes da pintura,
 * na primeira visita à Home da sessão — a flor completa nunca aparece antes do vídeo.
 * Não renderiza nada: o vídeo é inserido sobre a imagem oficial e removido ao fim.
 */
export function FlowerBloom({ src, ratio }: FlowerBloomProps) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.hasAttribute("data-bloom")) return;
    if (shouldPlayBloom(getActivePhase().animations.bloom.oncePerSession)) root.setAttribute("data-bloom", "play");
  }, []);

  useEffect(() => {
    if (document.documentElement.getAttribute("data-bloom") !== "play") return;
    const image = document.querySelector<HTMLImageElement>("[data-bloom-image]");
    if (!image) return;
    const controller = runBloom({ image, src, ratio, hold: 0.5 });
    return () => controller.dispose();
  }, [src, ratio]);

  return null;
}
