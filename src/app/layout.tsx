import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FastFood - Tez va Mazali Yetkazib Berish",
  description: "Eng mazali fast food mahsulotlari - burgerlar, pizza, tovuq va boshqalar. Tez yetkazib berish xizmati.",
  keywords: "fast food, burger, pizza, yetkazib berish, toshkent, taom",
  openGraph: {
    title: "FastFood - Tez va Mazali Yetkazib Berish",
    description: "Eng mazali fast food mahsulotlari. Tez yetkazib berish xizmati.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <body className={`${inter.className} antialiased bg-white`}>
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
