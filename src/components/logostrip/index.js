import Image from "next/image";
import config from "@/data/config.json";
import styles from "./logostrip.module.css";
export default function Logostrip() {
  return (
    <section className={styles.section}>
      <Image
        src={config.site.logo}
        alt={config.site.name}
        width={200}
        height={200}
      />
      <h1>{config.site.name}</h1>
      <p>{config.site.line}</p>
    </section>
  );
}