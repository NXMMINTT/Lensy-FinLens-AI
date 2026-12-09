import { Inter, Montserrat, Noto_Sans_Thai } from "next/font/google";

// FinLens v5 fonts. docs/theme-v5.css combines them into --font-sans (Inter, then Noto Sans Thai) and --font-logo.

/** English and numbers. */
export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

/** Thai. */
export const notoThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-thai",
});

/** The logo. */
export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
});

export const fontVariables = `${inter.variable} ${notoThai.variable} ${montserrat.variable}`;
