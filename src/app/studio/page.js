import Image from "next/image";
import config from "@/data/config.json";
import styles from "./page.module.css";
import Header from "@/components/header";
import Footer from "@/components/footer";


export default function Studio() {
  return (
		<>
		<Header />
			<main className={styles.main}>
		</main>
		<Footer />
  </>
  );
}
