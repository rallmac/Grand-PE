import React, { useState } from "react";
import HotProductCard from "./HotProductCard";
import ProductDetailsPopup from "../ProductDetailsPopup";

const hotProducts = [
  {
    name: "1.6KW Hybrid Inverter",
    description: "Reliable Power for Everyday Needs",
    image: "/images/itel/ITEL%201.6KW%20Hybrid%20Inverter.png",
    category: "Inverters",
  },
  {
    name: "10KWH 48V Battery",
    description: "Long-Lasting Energy Storage",
    image: "/images/itel/ITEL%2010KWH%2048V%20Battery.png",
    category: "Batteries",
  },
  {
    name: "620W PV Panel",
    description: "High-Efficiency Solar Harvesting",
    image: "/images/itel/Itel%20620W%20PV%20Panel.png",
    category: "Solar Panels",
  },
  {
    name: "Power Go Pro",
    description: "Portable Power, Anywhere You Go",
    image: "/images/itel/ITEL%20Power%20Go%20Pro.png",
    category: "All-In-One",
  },
];

function HotProducts() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const featuredProduct = {
    name: "Power Tank 1000W",
    description: "Heavy-Duty Backup Power",
    image: "/images/itel/ITEL%20Power%20Tank%201000W.png",
    category: "All-In-One",
  };

  return (
    <section className="bg-[#f5f5f5] px-3 pb-8 pt-5 md:px-4 md:pb-[75px] md:pt-8">
      <div className="mx-auto w-full max-w-[1200px]">

        {/* Section title */}
        <h2
          className="
            mb-5
            text-center
            text-[18px]
            font-bold
            tracking-[-0.3px]
            text-[#292929]

            md:mb-7
            md:text-[27px]
          "
        >
          Hot Products
        </h2>

        {/* Products grid */}
        <div
          className="
            grid
            grid-cols-2
            gap-2

            md:grid-cols-[1.2fr_0.9fr_0.9fr]
            md:grid-rows-2
            md:gap-[10px]
          "
        >

          {/* Featured solar product */}
          <article
            onClick={() => setSelectedProduct(featuredProduct)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedProduct(featuredProduct);
              }
            }}
            role="button"
            tabIndex={0}
            className="
              relative
              col-span-2
              row-span-1
              min-h-[330px]
              overflow-hidden
              rounded-[16px]
              bg-white
              cursor-pointer
              transition
              hover:shadow-md
              focus:outline-none
              focus:ring-2
              focus:ring-[#265073]/20

              md:col-span-1
              md:row-span-2
              md:min-h-[540px]
              md:rounded-[20px]
            "
          >

            {/* Product image */}
            <img
              src={featuredProduct.image}
              alt={featuredProduct.name}
              className="
                absolute
                inset-0
                h-full
                w-full
                object-contain
                object-center
                p-5
                pt-28
                md:p-8
                md:pt-32
              "
            />

            {/* Text overlay */}
            <div
              className="
                absolute
                left-0
                right-0
                top-0
                z-10
                flex
                flex-col
                items-center
                px-4
                pt-7
                text-center

                md:px-5
                md:pt-12
              "
            >
              <h3
                className="
                  max-w-[280px]
                  text-[25px]
                  font-bold
                  leading-[1.05]
                  tracking-[-0.5px]
                  text-[#333]

                  md:text-[32px]
                "
              >
                Power Tank
                <br />
                1000W
              </h3>

              <p
                className="
                  mt-2
                  text-[12px]
                  tracking-wide
                  text-[#777]

                  md:mt-3
                  md:text-[15px]
                "
              >
                Heavy-Duty Backup Power
              </p>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProduct(featuredProduct);
                }}
                className="
                  mt-4
                  flex
                  items-center
                  gap-3
                  rounded-full
                  border
                  border-[#222]
                  bg-white/80
                  px-5
                  py-2
                  text-[11px]
                  font-medium
                  text-[#222]
                  backdrop-blur-[2px]
                  transition
                  hover:bg-white

                  md:mt-5
                  md:px-6
                  md:py-2.5
                  md:text-[12px]
                "
              >
                Learn More
                <span className="text-[14px]">›</span>
              </button>
            </div>
          </article>

          {/* Other products */}
          {hotProducts.map((product) => (
            <HotProductCard
              key={product.name}
              {...product}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>
      </div>
      <ProductDetailsPopup product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
}

export default HotProducts;
