import Image from "next/image";
import Link from "next/link";
import styles from "./banner.module.css";

/**
 * @param {{ data: {
 *   title?: string,
 *   image?: { src: string, alt: string },
 *   paragraph?: string,
 *   link?: { href: string, text: string }
 * } }} props
 */
export default function Banner({ data }) {
  if (!data) {
    throw new TypeError("Banner requires a data object.");
  }

  if (
    data.title !== undefined &&
    (typeof data.title !== "string" || !data.title.trim())
  ) {
    throw new TypeError("Banner data.title must be a non-empty string when provided.");
  }

  if (
    data.image !== undefined &&
    (data.image === null ||
      typeof data.image.src !== "string" ||
      !data.image.src ||
      typeof data.image.alt !== "string")
  ) {
    throw new TypeError("Banner data.image requires string src and alt values.");
  }

  if (
    data.paragraph !== undefined &&
    typeof data.paragraph !== "string"
  ) {
    throw new TypeError("Banner data.paragraph must be a string.");
  }

  if (
    data.link !== undefined &&
    (data.link === null ||
      typeof data.link.href !== "string" ||
      !data.link.href ||
      typeof data.link.text !== "string" ||
      !data.link.text.trim())
  ) {
    throw new TypeError("Banner data.link requires href and non-empty text values.");
  }

  return (
    <section className={styles.banner}>
        {data.image && (
          <div className={styles.imageFrame}>
            <Image
              className={styles.image}
              src={data.image.src}
              alt={data.image.alt}
              fill
              sizes="(max-width: 48rem) 100vw, 48rem"
              />
          </div>
        )}
        {data.title && <h1 className={styles.title}>{data.title}</h1>}
        {data.paragraph && <p className={styles.paragraph}>{data.paragraph}</p>}
        {data.link && (
          <Link className={styles.link} href={data.link.href}>
            {data.link.text}
          </Link>
        )}
    </section>
  );
}