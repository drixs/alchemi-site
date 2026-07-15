import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alchemi Ventures — Built from inside the problem",
  description:
    "Alchemi Ventures builds fintech, government, and supply chain platforms for overlooked markets. Chemonics' venture studio turning 50+ years of field experience into ventures and licensable technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-gray-1">
        {children}
      </body>
    </html>
  );
}
