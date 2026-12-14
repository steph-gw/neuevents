import { Gilda_Display, Hanken_Grotesk, Noto_Serif_Display } from "next/font/google";

/** Site headline face (set by the home hero redesign). */
export const siteDisplay = Noto_Serif_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-site-display",
  display: "swap",
});

/** Site body and UI face. */
export const siteSans = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-site-sans",
  display: "swap",
});


/** Small titles (service names, quotes, celebration names): airy Didone that stays readable small. */
export const siteSerifSmall = Gilda_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-site-serif-small",
  display: "swap",
});
