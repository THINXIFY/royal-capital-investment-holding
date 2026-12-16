import { Inter, Playfair_Display } from "next/font/google";

/** Editorial serif — headings, titles, italic emphasis. */
export const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

/** Neutral sans — body, navigation, labels, buttons. */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});
