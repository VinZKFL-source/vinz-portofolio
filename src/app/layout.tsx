import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VINZ. — Kevin Ferdinand Lieman | Clipper, UGC & Landing Pages",
  description:
    "Short-form clipper and faceless UGC producer, landing page builder, and cybersecurity-certified operator based in Indonesia, working online over chat/email.",
  keywords: [
    "Short-Form Clipper",
    "Faceless UGC",
    "Landing Pages",
    "Kevin Ferdinand Lieman",
    "VinZ HQ",
    "Next.js",
    "TikTok Clips",
    "Missed-Call Recovery",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full`}
    >
      <body className="min-h-full bg-canvas text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
