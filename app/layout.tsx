import type { Metadata } from "next";
import { Alex_Brush, Marcellus, Mulish } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { seo } from "@/lib/seo";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  weight: "400",
  subsets: ["latin"],
});

const alexBrush = Alex_Brush({
  variable: "--font-alex-brush",
  weight: "400",
  subsets: ["latin"],
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: seo.siteName,
    template: `%s | ${seo.siteName}`,
  },
  description: seo.description,

  openGraph: {
    title: seo.siteName,
    description: seo.description,
    url: seo.url,
    siteName: seo.siteName,

    images: [
      {
        url: seo.image,
        width: 1200,
        height: 630,
      },
    ],

    locale: "fr_FR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: seo.siteName,
    description: seo.description,
    images: [seo.image],
  },

  metadataBase: new URL(
    seo.url
  ),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${marcellus.variable} ${alexBrush.variable} ${mulish.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
