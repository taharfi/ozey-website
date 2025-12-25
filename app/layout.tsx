import "./globals.css";
import { Bebas_Neue, Inter } from "next/font/google";
import type { ReactNode } from "react";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "OZEY",
  description: "Official website of artist Ozey",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${bebas.variable} ${inter.variable} bg-black text-white`}>
        {children}
      </body>
    </html>
  );
}
