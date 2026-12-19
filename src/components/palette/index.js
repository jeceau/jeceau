"use client";

import { useState } from "react";
import styles from "./palette.module.css";

const colors = [
  { name: "Noire", hex: "#111317", variable: "--hue-noire", text: "--hue-blanc" },
  { name: "Graph", hex: "#1C2026", variable: "--hue-graph", text: "--hue-blanc" },
  { name: "Slate", hex: "#343A43", variable: "--hue-slate", text: "--hue-blanc" },
  { name: "Argen", hex: "#B6BDC7", variable: "--hue-argen", text: "--hue-noire" },
  { name: "Bleus", hex: "#7B95A3", variable: "--hue-bleus", text: "--hue-noire" },
  { name: "Blanc", hex: "#F4F4F2", variable: "--hue-blanc", text: "--hue-noire" },
];

export default function Palette() {
  const [status, setStatus] = useState("");

  const copyColor = async (color) => {
    const hex = getComputedStyle(document.documentElement)
      .getPropertyValue(color.variable)
      .trim()
      .toUpperCase();

    try {
      await navigator.clipboard.writeText(hex);
      setStatus(`${color.name} ${hex} copied to clipboard.`);
    } catch (error) {
      console.error("Unable to copy the palette color to the clipboard.", error);
      setStatus(`Could not copy ${color.hex}. Check clipboard permissions and try again.`);
    }
  };

  return (
    <article className={styles.palette} aria-label="Color palette">
      <div className={styles.swatches}>
        {colors.map((color) => (
          <button
            key={color.variable}
            className={styles.swatch}
            type="button"
            style={{
              "--swatch-color": `var(${color.variable})`,
              "--swatch-text": `var(${color.text})`,
            }}
            onClick={() => copyColor(color)}
            aria-label={`Copy ${color.name}, ${color.hex}, to clipboard`}
            title={`Copy ${color.hex}`}
          />
        ))}
      </div>
      <p className={styles.status} role="status" aria-live="polite">
        {status}
      </p>
    </article>
  );
}