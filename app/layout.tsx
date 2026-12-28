import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
});

const description =
  "Front-end developer based in Gaza. I build responsive interfaces and interactive web applications with React, Next.js, TypeScript and Tailwind CSS.";

export const metadata: Metadata = {
  title: {
    default: "Saja Alwahedi | Front-End Developer",
    template: "%s | Saja Alwahedi",
  },
  description,
  authors: [{ name: "Saja Alwahedi" }],
  keywords: [
    "Front-End Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Portfolio",
    "Gaza",
  ],
  icons: {
    icon: "/me.png",         // أيقونة التبويب الأساسية
    shortcut: "/me.png",     // اختصار الأيقونة
    apple: "/me.png",        // للأجهزة التي تعمل بنظام iOS عند الحفظ على الشاشة الرئيسية
  },
  openGraph: {
    title: "Saja Alwahedi | Front-End Developer",
    description,
    type: "website",
    images: [
      {
        url: "/me.png",
        width: 800,
        height: 800,
        alt: "Saja Alwahedi",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#090a0f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plex.variable} ${plexArabic.variable} bg-[#090a0f] text-slate-100 antialiased`}
        style={{
          fontFamily:
            "var(--font-plex), var(--font-plex-arabic), system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
