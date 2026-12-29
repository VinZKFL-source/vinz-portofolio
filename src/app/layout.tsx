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
  title: "Kevin Ferdinand Lieman — Portfolio",
  description:
    "Portfolio of Kevin Ferdinand Lieman, Computer Science student at Binus University working on AI agents, cybersecurity, short-form video, and web projects.",
  keywords: [
    "Kevin Ferdinand Lieman",
    "Portfolio",
    "AI Agents",
    "Cybersecurity",
    "Binus University",
    "Next.js",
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
