import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LawyerQuest - Your Path to Justice",
  description:
    "An interactive educational app for aspiring lawyers. Explore the legal system, test your knowledge, and discover your path to a career in law!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${inter.variable} antialiased`}
      >
        <Navigation />
        <main className="relative z-10 pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}
