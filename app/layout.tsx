import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import FloatingContact from "@/components/FloatingContact";
import { site } from "@/lib/site";

const sora = Sora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} — Amerikada o'qish bo'yicha konsalting`,
  description:
    "MADAMI.UZ — universitetga hujjat, viza, til va grant bo'yicha to'liq yordam. Amerikada o'qish orzuyingizni haqiqatga aylantiring. Bepul konsultatsiya.",
  keywords: ["Amerikada o'qish", "chet elda o'qish", "viza", "universitet", "konsalting", "MADAMI"],
  openGraph: {
    title: `${site.name} — Amerikada o'qish bo'yicha konsalting`,
    description: "Universitetga hujjatdan uchishgacha — har bosqichda yoningizda.",
    type: "website",
    locale: "uz_UZ",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${sora.variable} ${manrope.variable}`}>
      <body>
        {children}
        <FloatingContact />
      </body>
    </html>
  );
}
