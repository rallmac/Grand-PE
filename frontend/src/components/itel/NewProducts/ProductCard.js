import React from "react";

function ProductCard({ name, description, image, category = "Product", onSelect }) {
  return (
    <article
      onClick={() => onSelect?.({ name, description, image, category })}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && onSelect) {
          e.preventDefault();
          onSelect({ name, description, image, category });
        }
      }}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      className={`
        flex
        min-h-[147px]
        flex-col
        overflow-hidden
        rounded-[14px]
        bg-white
        ${onSelect ? "cursor-pointer transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#265073]/20" : ""}

        md:min-h-[325px]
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
          px-3
          pt-3

          md:px-6
          md:pt-5
        "
      >
        <img
          src={image}
          alt={name}
          className="
            h-[105px]
            w-full
            max-w-[180px]
            object-contain
            object-center

            md:h-[220px]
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

          md:px-3
          md:pb-6
        "
      >
        <h3
          className="
            mb-1
            text-[10px]
            font-bold
            leading-tight
            text-[#363636]

            md:mb-2
            md:text-[21px]
          "
        >
          {name}
        </h3>

        <p
          className="
            text-[6px]
            leading-tight
            text-[#888]

            md:text-[12px]
          "
        >
          {description}
        </p>
      </div>
    </article>
  );
}

export default ProductCard;
