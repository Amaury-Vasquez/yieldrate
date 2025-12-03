import clsx from "clsx";
import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "amvasdev-ui/dist/index.css";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import {
  DESCRIPTION,
  KEYWORDS,
  SITE_CREATOR,
  SITE_URL,
  TITLE,
} from "@/constants/metadata";
import Provider from "@/providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/yieldrate.svg",
        width: 1200,
        height: 630,
        alt: "YieldRate - Investment Growth Visualization",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/yieldrate.svg"],
  },
  creator: SITE_CREATOR,
  metadataBase: SITE_URL,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={clsx(
          `antialiased bg-linear-to-br from-base-100 to-base-200 min-h-svh flex flex-col`,
          inter.variable,
          robotoMono.variable
        )}
      >
        <Provider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Provider>
      </body>
    </html>
  );
}
