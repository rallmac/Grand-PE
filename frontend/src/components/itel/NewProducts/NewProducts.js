import React, { useState } from "react";
import FeaturedProduct from "./FeaturedProduct";
import ProductCard from "./ProductCard";
import ProductDetailsPopup from "../ProductDetailsPopup";

const products = [
  {
    name: "8KW Hybrid Inverter",
    description: "Smart Conversion, Stable Output",
    image: "/images/itel/ITEL%208KW%20Hybrid%20Inverter.png",
    category: "Inverters",
  },
  {
    name: "5KWH 24V Battery",
    description: "Compact Storage for Home Systems",
    image: "/images/itel/ITEL%205KWH%2024V%20Battery.png",
    category: "Batteries",
  },
  {
    name: "410W PV Panel",
    description: "Efficient Solar for Every Roof",
    image: "/images/itel/Itel%20410W%20PV%20Panel.png",
    category: "Solar Panels",
  },
];

function NewProducts() {
  const [selectedProduct, setSelectedProduct] = useState(null);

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

          {/* Featured solar product */}
          <FeaturedProduct
            name="ITEL 12KW Hybrid Inverter"
            description="Power More. Save More. Live Better."
            image="/images/itel/ITEL%2012KW%20Hybrid%20Inverter.png"
            category="Inverters"
            onSelect={setSelectedProduct}
          />

          {/* Other products */}
          {products.map((product) => (
            <ProductCard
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

export default NewProducts;
