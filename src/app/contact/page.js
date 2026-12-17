import Image from "next/image";
import config from "@/data/config.json";
import styles from "./page.module.css";
import Header from "@/components/header";
import Footer from "@/components/footer";


export default function Contact() {
  return (
		<>
		<Header />
			<main className={styles.main}>
				<Image
					src={config.site.logo}
					alt={config.site.name}
					width={200}
					height={200}
				/>
				<h1>{config.site.name}</h1>
				<p>{config.site.line}</p>
		</main>
		<Footer />
  </>
  );
}
