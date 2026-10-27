import React from "react";
import FeaturedProduct from "./FeaturedProduct";
import ProductCard from "./ProductCard";

const products = [
  {
    name: "CITY 200s",
    description: "Pay Light, Play Strong",
    image: "/images/itel/city-200s.png",
  },
  {
    name: "A300+",
    description: "Two Screens. More Possibilities",
    image: "/images/itel/A300-desktop.png",
  },
  {
    name: "Buds 5",
    description: "32dB ANC Redefines Silence",
    image: "/images/itel/buds-5.png",
  },
];

function NewProducts() {
  return (
    <section
      id="products"
      className="
        bg-[#f5f5f5]
        px-3
        pb-8
        pt-7

        md:px-7
        md:pb-[70px]
        md:pt-[65px]
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1200px]
        "
      >

        {/* Section title */}
        <h2
          className="
            mb-6
            text-center
            text-[20px]
            font-bold
            tracking-[-0.4px]
            text-[#151515]

            md:mb-[48px]
            md:text-[32px]
            md:tracking-[-0.7px]
          "
        >
          New Products
        </h2>

        {/* Product grid */}
        <div
          className="
            grid
            grid-cols-2
            gap-[6px]

            md:grid-cols-3
            md:gap-[20px]
          "
        >

          {/* Featured Power 80 */}
          <FeaturedProduct
            name="POWER 80"
            description="No Case. Still Tough"
            image="/images/itel/power-80-desktop.png"
          />

          {/* Other products */}
          {products.map((product) => (
            <ProductCard
              key={product.name}
              {...product}
            />
          ))}

        </div>
      </div>
    </section>
  );
}

export default NewProducts;
