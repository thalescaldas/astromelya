"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ABOUT_SCULPTURE, type SculptureState } from "@/config/about";
import styles from "./About.module.css";

type Pose = readonly [opacity: number, scale: number, light: number];

/**
 * The Unbound — Ethereal Continuum (imagem translúcida oficial).
 *
 * Uma única escultura fixa atravessa os cinco capítulos. A rolagem nativa define
 * a pose (opacidade, escala e iluminação) interpolando entre os estados de cada
 * capítulo — sem deslocamento, sem parallax. A revelação inicial e a respiração
 * são CSS puro; com movimento reduzido, a escala permanece fixa.
 */
export function AboutSculpture() {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-state]"));
    const poses = sections.map((s) => ABOUT_SCULPTURE.poses[s.dataset.state as SculptureState] ?? ABOUT_SCULPTURE.poses.origin);
    if (!sections.length) return;

    let centers: number[] = [];
    let raf = 0;

    const measure = () => {
      centers = sections.map((s) => {
        const r = s.getBoundingClientRect();
        return r.top + window.scrollY + r.height / 2;
      });
    };

    const apply = () => {
      raf = 0;
      const y = window.scrollY + window.innerHeight / 2;
      let k = 0;
      while (k < centers.length - 2 && y > centers[k + 1]) k++;
      const span = centers[k + 1] - centers[k] || 1;
      const x = Math.min(1, Math.max(0, (y - centers[k]) / span));
      const t = x * x * (3 - 2 * x);
      const a: Pose = poses[k];
      const b: Pose = poses[Math.min(k + 1, poses.length - 1)];
      const mix = (i: number) => a[i] + (b[i] - a[i]) * t;
      frame.style.setProperty("--sculpture-opacity", mix(0).toFixed(3));
      frame.style.setProperty("--sculpture-scale", reduced.matches ? "1" : mix(1).toFixed(4));
      frame.style.setProperty("--sculpture-light", mix(2).toFixed(3));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const remeasure = () => {
      measure();
      schedule();
    };

    remeasure();
    const observer = new ResizeObserver(remeasure);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", remeasure);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  const { image } = ABOUT_SCULPTURE;
  return (
    <div className={styles.sculpture} aria-hidden="true" data-sculpture-stage>
      <div ref={frameRef} className={styles.sculptureFrame}>
        <div className={styles.sculptureEnter}>
          <div className={styles.sculptureBreath}>
            <Image
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              preload
              unoptimized
              className={styles.sculptureImage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
