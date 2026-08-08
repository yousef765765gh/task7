import type { Metadata } from "next";
import { Geist, Geist_Mono, Open_Sans } from "next/font/google";
import localFont from "next/font/local"
import "./globals.css";
import Footer from "@/components/layout/Footer";

const podcast = localFont({
  src: [
    {
      path: "../../public/fonts/podcast/Podcast.ttf",
      weight: "400",
      style: "normal",
    }
  ],
  variable: "--font-podcast"
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tours to Tuscany",
  description: "Bike rentals, guided tours, and transportation around Lucca and Tuscany.",
};

/** Root layout: loads fonts/global styles and wraps every page with the shared footer. */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${podcast.variable} ${geistSans.variable} ${openSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-open-sans">
        {children}
        <Footer />
      </body>
    </html>
  );
}
