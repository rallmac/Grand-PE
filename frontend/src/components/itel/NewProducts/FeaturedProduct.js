import React from "react";

function FeaturedProduct({ name, description, image, mobileImage, category = "Product", onSelect }) {
  const handleSelect = () => onSelect?.({ name, description, image, category });

  return (
    <article
      onClick={handleSelect}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && onSelect) {
          e.preventDefault();
          handleSelect();
        }
      }}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      className={`
        col-span-2
        flex
        min-h-[170px]
        items-center
        justify-between
        overflow-hidden
        rounded-[14px]
        bg-white
        px-4
        py-4
        ${onSelect ? "cursor-pointer transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#265073]/20" : ""}

        md:col-span-3
        md:min-h-[340px]
        md:rounded-[22px]
        md:px-[58px]
        md:py-6
      `}
    >
      {/* Text */}
      <div
        className="
          relative
          z-10
          w-[42%]

          md:w-[48%]
        "
      >
        <h3
          className="
            mb-1
            text-[14px]
            font-bold
            leading-tight
            tracking-[-0.3px]
            text-[#353535]

            md:mb-3
            md:text-[32px]
            md:tracking-[-0.8px]
          "
        >
          {name}
        </h3>

        <p
          className="
            mb-3
            text-[9px]
            text-[#777]

            md:mb-5
            md:text-[14px]
          "
        >
          {description}
        </p>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSelect();
          }}
          className="
            flex
            items-center
            gap-4
            rounded-full
            border
            border-[#222]
            bg-white
            px-4
            py-[6px]
            text-[8px]
            font-normal
            text-[#222]
            transition
            hover:bg-[#f5f5f5]

            md:gap-8
            md:px-[18px]
            md:py-[8px]
            md:text-[12px]
          "
        >
          <span>Learn More</span>

          <span className="text-[11px] md:text-[15px]">
            ›
          </span>
        </button>
      </div>

      {/* Product image */}
      <div
        className="
          flex
          h-[160px]
          w-[58%]
          items-center
          justify-center

          md:h-[320px]
          md:w-[52%]
        "
      >
        <picture className="flex h-full w-full items-center justify-center">
          {mobileImage && (
            <source media="(max-width: 767px)" srcSet={mobileImage} />
          )}
          <img
            src={image}
            alt={name}
            className="
              h-full
              w-full
              object-contain
              object-center
            "
          />
        </picture>
      </div>
    </article>
  );
}

export default FeaturedProduct;
