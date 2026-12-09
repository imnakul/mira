import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Hanken_Grotesk, Instrument_Sans, Inter, Shantell_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Shell } from "@/library/Shell";
import { REPO_URL, SITE, SITE_URL } from "@/library/site";
import { SmoothProviders } from "@/ui/SmoothProviders";
import "./globals.css";

// Mira's own face: every word of the library itself (sidebar, names, tabs). The components keep their fonts.
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-mira",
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
  // Mirrors the pearl canvas in tokens.css: light, and the soft dark (never near-black).
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f7" },
    { media: "(prefers-color-scheme: dark)", color: "#1d2024" },
  ],
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE.title,
    template: "%s | Mira",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.author.name, url: SITE.author.url }],
  creator: SITE.author.name,
  publisher: SITE.author.name,
  category: "Developer Tools",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  other: { "source-code": REPO_URL },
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
        <SmoothProviders>
          <Shell>{children}</Shell>
        </SmoothProviders>
      </body>
    </html>
  );
}
