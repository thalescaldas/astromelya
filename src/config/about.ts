/**
 * About — conteúdo oficial (versão simplificada, v1.0).
 */
export const ABOUT_COPY = {
  eyebrow: "About",
  title: "We create experiences.",
  body: ["Astromelya is an independent creative universe.", "Art. Design. Technology. Sound."],
  /** Assinatura em texto (substitui a assinatura HTZ, arquivada em HtzSignature.tsx). */
  signature: "thalesyas",
  explore: "Explore the universe",
} as const;

/**
 * Imagem do About — astromélia monocromática em fundo preto (proporção original 2:3).
 * A escultura Ethereal Continuum anterior permanece arquivada em
 * `public/about/ethereal-continuum.webp`.
 */
export const ABOUT_FLOWER = {
  src: "/about/astromelia.webp",
  width: 1024,
  height: 1536,
} as const;
