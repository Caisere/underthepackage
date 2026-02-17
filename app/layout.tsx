import type { Metadata } from "next";
import {JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layouts/navbar";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
})

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UnderThePackage",
  description: "Home of Packages, that speak on how packages work under the hood",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jetBrainsMono.className} ${jetBrainsMono.variable} ${syne.variable} antialiased`}
      >
        <main className="max-w-7xl p-2 w-full mx-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
