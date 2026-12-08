import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Hanken_Grotesk, Instrument_Sans, Inter, Shantell_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SmoothProviders } from "@/ui/SmoothProviders";
import "./globals.css";

// Murli UI's own face: every word of the library itself (sidebar, names, tabs). The components keep their fonts.
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-murli",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Temporary: the product visuals can switch to Inter (Visual font in the variant panel).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const shantellSans = Shantell_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-shantell",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f6f7",
  colorScheme: "light",
};

export const metadata: Metadata = {
  title: {
    default: "Murli UI: premium component ideas",
    template: "%s | Murli UI",
  },
  description: "A library of premium interface components: each one live, with its code and a ready prompt for coding agents.",
  applicationName: "Murli UI",
};

const THEME_SCRIPT = `if(matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.dataset.page="dark"`;

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrument.variable} ${hanken.variable} ${geist.variable} ${geistMono.variable} ${inter.variable} ${shantellSans.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="hari-canvas flex min-h-full flex-col">
        {/* Follow the system theme before the first paint on every page, so dark systems never flash the light page. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <SmoothProviders>{children}</SmoothProviders>
      </body>
    </html>
  );
}
