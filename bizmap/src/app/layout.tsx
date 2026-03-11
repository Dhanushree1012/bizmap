import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ShopsProvider } from "@/context/ShopsContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BizMap – AI Business Opportunity Intelligence Platform",
  description: "Discover business opportunities with AI-powered insights",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ShopsProvider>{children}</ShopsProvider>
      </body>
    </html>
  );
}
