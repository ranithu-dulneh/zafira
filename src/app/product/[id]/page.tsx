"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Accordion from "@/components/Accordion";

// Mock data
const mockProduct = {
  id: "1",
  title: "Luminescent Pearl Drop Earrings",
  price: 125000,
  description: "Exquisite South Sea pearls suspended from a cascade of brilliant-cut diamonds. A masterpiece of timeless elegance, crafted to capture the light from every angle.",
  images: [
    "https://images.unsplash.com/photo-1599643478524-fb66f4568ddf?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=1200",
  ],
  materials: [
    { id: "champagne-gold", name: "Champagne Gold", hex: "#d4af37" },
    { id: "silver-platinum", name: "Silver-Platinum", hex: "#e5e4e2" },
    { id: "rose-gold", name: "Rose Gold", hex: "#b76e79" },
  ]
};

export default function ProductDetailPage() {
  const router = useRouter();
  const { addToCart } = useCart();
  const [selectedMaterial, setSelectedMaterial] = useState(mockProduct.materials[0]);
  const [mainImage, setMainImage] = useState(mockProduct.images[0]);

  const handleAddToCart = () => {
    addToCart({
      id: mockProduct.id,
      title: mockProduct.title,
      price: mockProduct.price,
      material: selectedMaterial.name,
      image: mockProduct.images[0],
      quantity: 1,
    });
  };

  const handleBuyNow = () => {
    addToCart({
      id: mockProduct.id,
      title: mockProduct.title,
      price: mockProduct.price,
      material: selectedMaterial.name,
      image: mockProduct.images[0],
      quantity: 1,
    });
    router.push("/checkout");
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
        {/* Image Gallery */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 animate-fade-in">
          <div className="relative aspect-[4/5] w-full bg-[#111111]/5 overflow-hidden">
            <Image
              src={mainImage}
              alt={mockProduct.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {mockProduct.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setMainImage(img)}
                className={`relative w-20 h-24 flex-shrink-0 border transition-all ${mainImage === img ? 'border-[#111111]' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <Image src={img} alt={`Thumbnail ${idx}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="w-full md:w-1/2 flex flex-col pt-4 md:pt-12 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-4">{mockProduct.title}</h1>
          <p className="font-sans text-xl tracking-wider mb-8">
            Rs. {mockProduct.price.toLocaleString("en-IN")}
          </p>

          <div className="divider mb-8"></div>

          <p className="text-[#111111]/80 leading-relaxed font-light mb-10">
            {mockProduct.description}
          </p>

          {/* Material Selection */}
          <div className="mb-12">
            <h3 className="uppercase tracking-widest text-xs font-medium mb-4">Material: {selectedMaterial.name}</h3>
            <div className="flex gap-4">
              {mockProduct.materials.map((material) => (
                <button
                  key={material.id}
                  onClick={() => setSelectedMaterial(material)}
                  className={`w-8 h-8 rounded-none transition-transform hover:scale-110 relative ${
                    selectedMaterial.id === material.id ? "ring-1 ring-offset-4 ring-[#111111]" : ""
                  }`}
                  style={{ backgroundColor: material.hex }}
                  aria-label={material.name}
                />
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-4 mb-16">
            <button onClick={handleBuyNow} className="btn-primary w-full py-4 text-sm">
              Buy Now
            </button>
            <button onClick={handleAddToCart} className="btn-ghost w-full py-4 text-sm">
              Add to Bag
            </button>
          </div>

          {/* Information Accordions */}
          <div className="flex flex-col mt-auto">
            <Accordion title="Warranty Details">
              <p>Comprehensive 2-Year Care Plan & Authenticity Guarantee. Every piece of ZAFIRA jewellery is guaranteed against defects in material and workmanship.</p>
            </Accordion>
            <Accordion title="Return Policy">
              <p>Complimentary returns within 14 days of delivery. Items must be in their original, unworn condition with all tags and packaging intact.</p>
            </Accordion>
            <Accordion title="Instructions & Care">
              <p>Avoid contact with perfumes, lotions, and harsh chemicals. Store in the original ZAFIRA pouch or a soft-lined box. Clean gently with a soft, lint-free cloth.</p>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}
