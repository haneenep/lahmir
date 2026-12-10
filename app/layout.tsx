import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Montserrat echoes the geometric wordmark in the logo; Inter keeps body text clean and readable.
// Both are bundled in app/fonts (OFL licence), so builds never depend on Google's servers.
const head = localFont({ src: "./fonts/Montserrat.woff2", weight: "100 900", variable: "--font-head-src", display: "swap" });
const serif = localFont({
  src: [
    { path: "./fonts/Fraunces.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/Fraunces-Italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-serif-src", display: "swap",
});
const body = localFont({ src: "./fonts/Inter.woff2", weight: "100 900", variable: "--font-body-src", display: "swap" });

export const metadata: Metadata = {
  title: "LAHMIR GROUP | Transportation & Real Estate in Abu Dhabi",
  description:
    "LAHMIR GROUP is an Abu Dhabi-based group in real estate and transportation, including oil field transport through Bronze Way Transport Services, serving UAE operations since 2000.",
  openGraph: { title: "LAHMIR GROUP | Transportation & Real Estate", description: "Property and movement, built to last. Abu Dhabi, UAE.", type: "website" },
};
export const viewport: Viewport = { themeColor: "#0E4440", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
