import styles from "./page.module.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Logostrip from "@/components/logostrip";


export default function Home() {
  return (
		<>
		<Header />
		<main className={styles.main}>
			<Logostrip />	
		</main>
		<Footer />
  	</>
  );
}
