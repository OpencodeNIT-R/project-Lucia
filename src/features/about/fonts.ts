import { Poppins } from "next/font/google";

/* Body font the About design uses on top of the site-wide Anton (headings) and Barlow Condensed (labels). */
export const aboutBody = Poppins({
  weight: ["500", "600"],
  subsets: ["latin"],
  variable: "--font-about-body",
});
