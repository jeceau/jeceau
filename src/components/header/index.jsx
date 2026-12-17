import Image from "next/image";
import styles from "./header.module.css"
import config from "@/data/config.json";
import Link from "next/link";
export default function Header() {
	return (
		<header className={styles.header}>
			<Link href="/" aria-label="JECEAU's homepage">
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
			</Link>
			<nav>
				<ul>
					{config.page.map((link, index) => (
						<li key={link || index}><Link href={`/${link}`}>{link}</Link></li>
					))}
				</ul>
			</nav>
		</header>
	)
}
