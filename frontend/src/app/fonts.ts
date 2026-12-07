import { Inter, Mali, Noto_Sans_Thai } from "next/font/google";

/**
 * FinLens brief V2: Inter for Latin text and numbers, Noto Sans Thai for Thai. Inter has no Thai
 * glyphs, so every stack lists Inter first and Noto Sans Thai next: Thai falls through to Noto.
 */
export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-latin",
});

export const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-thai",
});

/** Handwritten notes, stickers and doodle labels (kept from the U-Ledger reference UI). */
export const mali = Mali({
  subsets: ["thai", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hand",
});

export const fontVariables = `${inter.variable} ${notoSansThai.variable} ${mali.variable}`;
