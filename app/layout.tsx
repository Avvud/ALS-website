import type { Metadata, Viewport } from "next";
import { Barlow_Semi_Condensed, Public_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Barlow_Semi_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" });
const text = Public_Sans({ subsets: ["latin"], variable: "--font-text" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alsengineering.com.sg"),
  title: { default: "ALS Engineering | Waterproofing, Scaffolding, Roofing, Renovation | Singapore", template: "%s | ALS Engineering" },
  description: "Waterproofing, scaffolding, roofing and renovation for residential, commercial and industrial buildings across Singapore. BCA CR13, BCA CR01, MOM Approved Scaffolding Contractor.",
  openGraph: { siteName: "ALS Engineering", locale: "en_SG", type: "website", images: ["/images/flat-roof.jpg"] },
};
export const viewport: Viewport = { themeColor: "#101923" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-SG" className={`${display.variable} ${text.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
