import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

// Inter 800 khusus wordmark "Majma"
const inter = Inter({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-inter",
  display: "swap",
});

const title = "Majma — Marketplace Umroh & Haji dari Travel Terverifikasi";
const description =
  "Cari travel umroh & haji sesuai kota dan tanggal keberangkatan. Bandingkan paket dari travel berizin resmi Kemenag, plus tools & jasa digital untuk bisnis Anda.";

export const metadata: Metadata = {
  metadataBase: new URL("https://wasilah-umroh-app.vercel.app"),
  title,
  description,
  applicationName: "Majma",
  openGraph: {
    title,
    description,
    siteName: "Majma",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
