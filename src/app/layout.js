import config from "@/data/config.json";
import { Bodoni_Moda, Inter_Tight } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-bodoni",
  display: "swap",
});

const inter = Inter_Tight({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: `${config.site.name} | ${config.site.line}`,
  description: config.site.desc,
};

export default function RootLayout({ children }) {
  return (
		<html lang="en">
			<head>
				<meta name="apple-mobile-web-app-title" content="Jeceau" />
			</head>
      <body
        className={`${bodoni.variable} ${inter.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
