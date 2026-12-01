import Image from "next/image";
import Link from "next/link";
import { ABOUT_COPY, ABOUT_FLOWER } from "@/config/about";
import { routes } from "@/config/site";
import styles from "./About.module.css";

/**
 * About — uma única tela: manifesto curto, assinatura em texto e a astromélia
 * monocromática em fundo preto absoluto.
 */
export function AboutPage() {
  return (
    <section className={styles.about} aria-labelledby="about-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{ABOUT_COPY.eyebrow}</p>
        <h1 id="about-title" className={styles.title}>
          {ABOUT_COPY.title}
        </h1>
        {ABOUT_COPY.body.map((paragraph) => (
          <p key={paragraph} className={styles.body}>
            {paragraph}
          </p>
        ))}

        <p className={styles.signature}>{ABOUT_COPY.signature}</p>

        <Link href={routes.projects} className={styles.explore}>
          {ABOUT_COPY.explore}
          <span className={styles.arrow} aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>

      <div className={styles.flower} aria-hidden="true">
        <Image
          src={ABOUT_FLOWER.src}
          alt=""
          width={ABOUT_FLOWER.width}
          height={ABOUT_FLOWER.height}
          preload
          unoptimized
          className={styles.flowerImage}
        />
      </div>
    </section>
  );
}
