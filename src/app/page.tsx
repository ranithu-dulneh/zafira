import Image from "next/image";
import Link from "next/link";

// Mock data for featured jewelry (would normally come from Firestore)
const featuredProducts = [
  {
    id: "1",
    title: "Luminescent Pearl Drop",
    price: 125000,
    image: "https://images.unsplash.com/photo-1599643478524-fb66f4568ddf?auto=format&fit=crop&q=80&w=800",
    category: "Earrings",
  },
  {
    id: "2",
    title: "Eternity Diamond Band",
    price: 345000,
    image: "https://images.unsplash.com/photo-1605100804763-247f66122c81?auto=format&fit=crop&q=80&w=800",
    category: "Rings",
  },
  {
    id: "3",
    title: "Sapphire Halo Pendant",
    price: 280000,
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800",
    category: "Necklaces",
  },
  {
    id: "4",
    title: "Classic Tennis Bracelet",
    price: 450000,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
    category: "Bracelets",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Cinematic Hero Section */}
      <section className="relative h-[85vh] w-full bg-[#111111] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Jewelry Collection"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10 animate-fade-in">
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-[#fcfcfc] mb-6 tracking-wide drop-shadow-md">
            The Art of Elegance
          </h2>
          <p className="text-[#fcfcfc]/80 max-w-md mx-auto mb-10 text-sm md:text-base tracking-widest uppercase">
            Discover our curated collection of extraordinary pieces, crafted for eternity.
          </p>
          <Link
            href="#collection"
            className="border border-[#fcfcfc] bg-transparent text-[#fcfcfc] px-8 py-4 uppercase tracking-[0.2em] text-xs font-medium transition-all hover:bg-[#fcfcfc] hover:text-[#111111]"
          >
            Explore the Collection
          </Link>
        </div>
      </section>

      {/* Featured Collection - Asymmetrical Grid */}
      <section id="collection" className="container mx-auto px-4 py-24 md:py-32">
        <div className="text-center mb-16 md:mb-24 animate-fade-in">
          <h3 className="font-serif text-3xl md:text-4xl mb-4">Curated Signatures</h3>
          <div className="w-12 h-px bg-[#111111] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-16 md:gap-y-24">
          {featuredProducts.map((product, index) => {
            // Create an asymmetrical layout pattern
            let colSpan = "md:col-span-6";
            let marginTop = "md:mt-0";
            let height = "aspect-[3/4]";

            if (index % 4 === 0) {
              colSpan = "md:col-span-7";
              height = "aspect-[4/5]";
            } else if (index % 4 === 1) {
              colSpan = "md:col-span-4 md:col-start-9";
              marginTop = "md:mt-32";
              height = "aspect-square";
            } else if (index % 4 === 2) {
              colSpan = "md:col-span-5";
              height = "aspect-[3/4]";
            } else if (index % 4 === 3) {
              colSpan = "md:col-span-6 md:col-start-7";
              marginTop = "md:mt-16";
              height = "aspect-[16/9]";
            }

            return (
              <Link
                href={`/product/${product.id}`}
                key={product.id}
                className={`group flex flex-col ${colSpan} ${marginTop}`}
              >
                <div className={`relative w-full ${height} mb-6 overflow-hidden bg-[#111111]/5`}>
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-[#111111]/0 group-hover:bg-[#111111]/5 transition-colors duration-500"></div>
                </div>
                <div className="flex flex-col items-center text-center">
                  <span className="text-[10px] uppercase tracking-widest text-[#111111]/60 mb-2">
                    {product.category}
                  </span>
                  <h4 className="font-serif text-lg mb-2">{product.title}</h4>
                  <p className="text-sm tracking-wider">
                    Rs. {product.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Brand Ethos Section */}
      <section className="bg-[#111111] text-[#fcfcfc] py-24 px-4 text-center">
        <div className="container mx-auto max-w-3xl">
          <h3 className="font-serif text-3xl mb-8">A Legacy of Purity</h3>
          <p className="text-[#fcfcfc]/80 leading-relaxed font-light mb-10">
            Every ZAFIRA creation is a testament to uncompromising quality and visionary design. As the official jewellery partner of LUXE, we source only the most exceptional materials to craft pieces that transcend generations.
          </p>
          <div className="divider bg-[#fcfcfc]/20 mx-auto w-24"></div>
        </div>
      </section>
    </div>
  );
}
