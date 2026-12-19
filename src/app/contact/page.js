import config from "@/data/config.json";
import styles from "./page.module.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Link from "next/link";

const iconGlyphs = {
  github: "github",
  facebook: "fb",
  instagram: "ig",
};

export default function Contact() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <nav className={styles.socialLinks} aria-label="Social media">
          {config.icon.map((icon) => {
            const glyph = iconGlyphs[icon.name];

            if (!glyph) {
              throw new Error(`No icon glyph is configured for ${icon.name}.`);
            }

            return (
              <Link
                key={icon.name}
                className={styles.socialLink}
                href={`https://${icon.name}.com/${config.site.nick}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${icon.name}`}
              >
                <i className={`icon icon-${glyph}`} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>
        <p className={styles.handle}>@jeceau</p>
      </main>
      <Footer />
    </>
  );
}
