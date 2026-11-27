import { Bricolage_Grotesque, Figtree, JetBrains_Mono } from "next/font/google";

// Display: Bricolage Grotesque — a characterful grotesque with ink-trap detail
// that suits a design and print studio. For headings only.
export const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

// Body: Figtree — friendly, very legible at small sizes.
export const bodyFont = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// Mono: only for tiny labels.
export const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});
