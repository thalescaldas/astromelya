import Image from "next/image";
import Link from "next/link";
import { ABOUT_COPY, ABOUT_SCULPTURE } from "@/config/about";
import { routes } from "@/config/site";
import { HtzSignature } from "./HtzSignature";
import styles from "./About.module.css";

/**
 * About — uma única tela: manifesto curto, assinatura HTZ e a escultura
 * The Unbound (Ethereal Continuum) em fundo preto absoluto.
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

        <div className={styles.signature}>
          <p className={styles.signatureLabel}>{ABOUT_COPY.signatureLabel}</p>
          <HtzSignature className={styles.signatureMark} label={ABOUT_COPY.signatureAlt} />
        </div>

        <Link href={routes.projects} className={styles.explore}>
          {ABOUT_COPY.explore}
          <span className={styles.arrow} aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>

      <div className={styles.sculpture} aria-hidden="true">
        <Image
          src={ABOUT_SCULPTURE.src}
          alt=""
          width={ABOUT_SCULPTURE.width}
          height={ABOUT_SCULPTURE.height}
          preload
          unoptimized
          className={styles.sculptureImage}
        />
      </div>
    </section>
  );
}
