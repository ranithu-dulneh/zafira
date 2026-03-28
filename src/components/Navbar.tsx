"use client";

import Link from "next/link";
import { ShoppingBag, Menu } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart, setIsCartOpen } = useCart();
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="fixed top-0 w-full bg-[#fcfcfc]/90 backdrop-blur-md z-50 border-b border-[#111111]/10">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <button className="p-2 -ml-2 hover:bg-[#111111]/5 transition-colors">
          <Menu className="w-6 h-6 stroke-1" />
        </button>

        <Link href="/" className="flex flex-col items-center">
          <h1 className="font-serif text-3xl tracking-widest uppercase">Zafira</h1>
          <span className="text-[10px] tracking-widest text-[#111111]/60 uppercase mt-1">
            Official jewellery partner of LUXE
          </span>
        </Link>

        <button
          className="p-2 -mr-2 relative hover:bg-[#111111]/5 transition-colors"
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingBag className="w-6 h-6 stroke-1" />
          {itemCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#111111] text-[#fcfcfc] text-[10px] flex items-center justify-center font-medium">
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
