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
  title: "VINZ HQ. — Kevin Ferdinand Lieman | AI Systems Architect",
  description:
    "AI Systems Architect & Security-First Automation Engineer. Autonomous AI agents, local-first desktop software, rapid full-stack MVPs, and programmatic video engines for US & EU teams.",
  keywords: [
    "AI Systems Architect",
    "Security-First Automation",
    "Kevin Ferdinand Lieman",
    "VinZ HQ",
    "Tauri",
    "Next.js",
    "Multi-Agent Systems",
    "Remotion",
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
