import localFont from "next/font/local";

export const displayFont = localFont({
  src: "./fonts/BricolageGrotesque-latin.woff2",
  weight: "500 800",
  variable: "--font-display",
  display: "swap",
});

export const bodyFont = localFont({
  src: "./fonts/Figtree-latin.woff2",
  weight: "400 700",
  variable: "--font-body",
  display: "swap",
});

export const monoFont = localFont({
  src: "./fonts/JetBrainsMono-latin.woff2",
  weight: "400 500",
  variable: "--font-mono",
  display: "swap",
});
