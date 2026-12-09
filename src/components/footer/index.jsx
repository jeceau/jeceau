"use client";
import styles from "./footer.module.css";
import config from "@/data/config.json";
export default function Footer() {
	const ans = new Date().getFullYear();
	return (
		<footer className={styles.footer}>
			<p>&copy; {ans}. {config.site.name}. All rights reserved.</p>
		</footer>
	)
}
