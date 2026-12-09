import Image from "next/image";
import styles from "./header.module.css"
import config from "@/data/config.json";
export default function Header() {
	return (
		<header className={styles.header}>
			<figure>
				<Image
					src={config.site.logo}
					alt={`${config.site.name}'s logo`}
					width={200}
					height={200}
				/>
			</figure>
			<figcaption>
				{config.site.name}
			</figcaption>
			<nav>
				<ul>
					{config.page.map((link, index) => (
					<li key={link || index}>{link}</li>
					))}
				</ul>
			</nav>
		</header>
	)
}
