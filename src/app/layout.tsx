import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin", "cyrillic"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://maks-nerd.github.io"),
  title: "Maksym Kalishenko · Web Tech Lead & Senior Full-Stack Engineer",
  description: "Web tech lead and senior full-stack engineer with 9+ years of experience. React, Next.js, TypeScript, Node.js, Go.",
  openGraph: { images: [{ url: "/og.png", width: 1200, height: 630 }], type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#07070b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* pick the theme before the first paint: saved choice, otherwise the system setting */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;if(t==='light'){var m=document.querySelector('meta[name=theme-color]');if(m)m.content='#f5f4fa'}}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
