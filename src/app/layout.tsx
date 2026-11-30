import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocalBusinessJsonLd from "@/components/LocalBusinessJsonLd";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
})

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Callie's Little Paws Lodge",
  description: "Cage-free, at-home luxury boarding in Mobile, AL, where your dog gets one-on-one human attention.",
  robots: { index: false, follow: false }, // remove at launch 
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return ( 
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-body text-slate-900 antialiased">
        <Analytics />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <LocalBusinessJsonLd />
      </body>
    </html>
  );
}