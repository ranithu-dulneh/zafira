"use client";

import { useCart } from "@/context/CartContext";
import { X, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, cartTotal } = useCart();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#111111]/40 backdrop-blur-sm z-[60]"
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeOut" }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#fcfcfc] shadow-2xl z-[70] flex flex-col border-l border-[#111111]/10"
          >
            <div className="flex items-center justify-between p-6 border-b border-[#111111]/10">
              <h2 className="font-serif text-xl uppercase tracking-widest">Your Bag</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-[#111111]/5 transition-colors"
              >
                <X className="w-5 h-5 stroke-1" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-[#111111]/60 gap-4">
                  <p className="uppercase tracking-widest text-sm">Your bag is empty.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="btn-ghost"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${item.material}`} className="flex gap-4 group">
                    <div className="w-24 h-32 relative bg-[#111111]/5">
                      <Image
                        src={item.image || "/placeholder.jpg"}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h3 className="font-serif text-sm uppercase tracking-wider mb-1">{item.title}</h3>
                        <p className="text-xs text-[#111111]/60 uppercase tracking-widest">{item.material}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm">Rs. {item.price.toLocaleString("en-IN")}</p>
                        <div className="flex items-center gap-4">
                          <span className="text-xs">Qty: {item.quantity}</span>
                          <button
                            onClick={() => removeFromCart(item.id, item.material)}
                            className="text-[#111111]/40 hover:text-[#111111] transition-colors"
                          >
                            <Trash2 className="w-4 h-4 stroke-1" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#111111]/10 p-6 bg-[#fcfcfc] flex flex-col gap-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="uppercase tracking-widest text-sm text-[#111111]/60">Subtotal</span>
                  <span className="font-serif text-lg">Rs. {cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <p className="text-[10px] text-center text-[#111111]/60 uppercase tracking-widest mb-2">
                  Shipping and taxes calculated at checkout
                </p>
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="btn-primary w-full text-center block"
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
