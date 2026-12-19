import Image from "next/image";
import config from "@/data/config.json";
import styles from "./page.module.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Banner from "@/components/banner";
import Palette from "@/components/palette";


export default function Studio() {
  return (
		<>
		<Header />
		<main className={styles.main}>
			<article>
				<Banner data={{
					paragraph: "\"If you wish to make an apple pie from scratch, you must first invent the universe.\""
				}} />
				<Palette />
			</article>
		</main>
		<Footer />
  </>
  );
}
