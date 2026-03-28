import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Cart from "@/components/Cart";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ZAFIRA | Official jewellery partner of LUXE",
  description: "Ultra-premium fine jewelry brand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col antialiased bg-[#fcfcfc] text-[#111111]">
        <CartProvider>
          <Navbar />
          <Cart />
          <main className="flex-grow pt-20">
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  );
}
