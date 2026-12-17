import React from "react";

function HotProductCard({ name, description, image, category = "Product", onSelect }) {
  const product = { name, description, image, category };
  return (
    <article
      onClick={() => onSelect?.(product)}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && onSelect) {
          e.preventDefault();
          onSelect(product);
        }
      }}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      className={`
        flex
        min-h-[180px]
        flex-col
        overflow-hidden
        rounded-[16px]
        bg-white
        ${onSelect ? "cursor-pointer transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#265073]/20" : ""}

        md:min-h-[265px]
        md:rounded-[20px]
      `}
    >
      {/* Product image */}
      <div
        className="
          flex
          flex-1
          items-center
          justify-center
          overflow-hidden
          bg-[#fcfcfc]
          px-4
          pt-3

          md:px-5
          md:pt-5
        "
      >
        <img
          src={image}
          alt={name}
          className="
            h-[135px]
            w-full
            max-w-[240px]
            object-contain
            object-center

            md:h-[190px]
            md:max-w-[280px]
          "
        />
      </div>

      {/* Product information */}
      <div
        className="
          px-2
          pb-4
          text-center

          md:px-4
          md:pb-6
        "
      >
        <h3
          className="
            text-[13px]
            font-bold
            leading-tight
            tracking-[-0.2px]
            text-[#333]

            md:text-[18px]
          "
        >
          {name}
        </h3>

        <p
          className="
            mt-2
            text-[8px]
            leading-tight
            text-[#888]

            md:text-[11px]
          "
        >
          {description}
        </p>
      </div>
    </article>
  );
}

export default HotProductCard;
