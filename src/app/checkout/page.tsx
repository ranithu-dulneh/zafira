"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function CheckoutPage() {
  const { cart, cartTotal } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("bank");

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center min-h-[60vh] gap-6 animate-fade-in">
        <h1 className="font-serif text-3xl">Your bag is empty</h1>
        <Link href="/" className="btn-primary">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <Link href="/" className="inline-flex items-center text-sm uppercase tracking-widest text-[#111111]/60 hover:text-[#111111] transition-colors mb-8">
        <ChevronLeft className="w-4 h-4 mr-2 stroke-1" />
        Back to Shopping
      </Link>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        {/* Checkout Form */}
        <div className="w-full lg:w-3/5 animate-fade-in">
          <h1 className="font-serif text-3xl mb-8">Checkout</h1>

          <form className="flex flex-col gap-10">
            {/* Contact Info */}
            <div>
              <h2 className="text-sm uppercase tracking-widest mb-4">Contact Information</h2>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border-b border-[#111111]/20 py-3 bg-transparent placeholder-[#111111]/40 focus:outline-none focus:border-[#111111] transition-colors"
                required
              />
            </div>

            {/* Shipping Info */}
            <div>
              <h2 className="text-sm uppercase tracking-widest mb-4">Shipping Address</h2>
              <div className="flex flex-col gap-4">
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-1/2 border-b border-[#111111]/20 py-3 bg-transparent placeholder-[#111111]/40 focus:outline-none focus:border-[#111111] transition-colors"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-1/2 border-b border-[#111111]/20 py-3 bg-transparent placeholder-[#111111]/40 focus:outline-none focus:border-[#111111] transition-colors"
                    required
                  />
                </div>
                <input
                  type="text"
                  placeholder="Address"
                  className="w-full border-b border-[#111111]/20 py-3 bg-transparent placeholder-[#111111]/40 focus:outline-none focus:border-[#111111] transition-colors"
                  required
                />
                <input
                  type="text"
                  placeholder="Apartment, suite, etc. (optional)"
                  className="w-full border-b border-[#111111]/20 py-3 bg-transparent placeholder-[#111111]/40 focus:outline-none focus:border-[#111111] transition-colors"
                />
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    className="w-1/3 border-b border-[#111111]/20 py-3 bg-transparent placeholder-[#111111]/40 focus:outline-none focus:border-[#111111] transition-colors"
                    required
                  />
                  <input
                    type="text"
                    placeholder="State"
                    className="w-1/3 border-b border-[#111111]/20 py-3 bg-transparent placeholder-[#111111]/40 focus:outline-none focus:border-[#111111] transition-colors"
                    required
                  />
                  <input
                    type="text"
                    placeholder="PIN Code"
                    className="w-1/3 border-b border-[#111111]/20 py-3 bg-transparent placeholder-[#111111]/40 focus:outline-none focus:border-[#111111] transition-colors"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div>
              <h2 className="text-sm uppercase tracking-widest mb-4">Payment Method</h2>
              <div className="flex flex-col border border-[#111111]/20">
                <label className={`flex items-center p-4 cursor-pointer border-b border-[#111111]/20 transition-colors ${paymentMethod === 'bank' ? 'bg-[#111111]/5' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={() => setPaymentMethod('bank')}
                    className="mr-4 accent-[#111111]"
                  />
                  <span className="text-sm">Bank Transfer</span>
                </label>
                <label className={`flex items-center p-4 cursor-pointer border-b border-[#111111]/20 transition-colors ${paymentMethod === 'cod' ? 'bg-[#111111]/5' : ''}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mr-4 accent-[#111111]"
                  />
                  <span className="text-sm">Cash On Delivery (COD)</span>
                </label>
                <label className="flex items-center p-4 cursor-not-allowed opacity-50 bg-[#111111]/5">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    disabled
                    className="mr-4"
                  />
                  <span className="text-sm flex flex-col">
                    Visa / Mastercard
                    <span className="text-[10px] uppercase tracking-widest mt-1">Currently Unavailable</span>
                  </span>
                </label>
              </div>
            </div>

            <button type="button" className="btn-primary w-full py-5 text-sm mt-4">
              Complete Order
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-2/5 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="bg-[#111111]/5 p-8 sticky top-28">
            <h2 className="font-serif text-xl mb-6">Order Summary</h2>

            <div className="flex flex-col gap-6 mb-8 max-h-[40vh] overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={`${item.id}-${item.material}`} className="flex gap-4">
                  <div className="w-16 h-20 relative bg-[#fcfcfc]">
                    <Image src={item.image} alt={item.title} fill className="object-cover" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#111111] text-[#fcfcfc] text-[10px] flex items-center justify-center rounded-full">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="font-serif text-sm truncate">{item.title}</h3>
                    <p className="text-[10px] text-[#111111]/60 uppercase tracking-widest">{item.material}</p>
                    <p className="text-sm mt-1">Rs. {(item.price * item.quantity).toLocaleString("en-IN")}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="divider mb-6"></div>

            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between text-[#111111]/60">
                <span>Subtotal</span>
                <span>Rs. {cartTotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[#111111]/60">
                <span>Shipping</span>
                <span>Complimentary</span>
              </div>

              <div className="divider my-3"></div>

              <div className="flex justify-between items-center">
                <span className="uppercase tracking-widest text-xs">Total</span>
                <span className="font-serif text-2xl">Rs. {cartTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
