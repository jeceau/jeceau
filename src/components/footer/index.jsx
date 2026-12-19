"use client";
import { useEffect, useState } from "react";
import styles from "./footer.module.css";
import config from "@/data/config.json";

export default function Footer() {
	const [year, setYear] = useState(null);

	useEffect(() => {
		const timeoutId = window.setTimeout(() => {
			setYear(new Date().getFullYear());
		}, 0);

		return () => window.clearTimeout(timeoutId);
	}, []);

	return (
		<footer className={styles.footer}>
			<p>&copy; {year && `${year}. `}{config.site.nick}. All rights reserved.</p>
		</footer>
	)
}
