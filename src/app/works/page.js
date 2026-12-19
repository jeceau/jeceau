import Image from "next/image";
import config from "@/data/config.json";
import styles from "./page.module.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Banner from "@/components/banner";


export default function Works() {
  return (
		<>
		<Header />
			<main className={styles.main}>
				<article>
					<Banner data={{
						paragraph: "\"The chief forms of beauty are order and symmetry and definiteness.\" — Aristotle, Metaphysics"
					}} />	
				</article>
		</main>
		<Footer />
  </>
  );
}
