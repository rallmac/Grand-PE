import React from "react";
import NewsCard from "./NewsCard";

function NewsList({ items }) {
  return (
    <div className="flex w-full flex-col">

      {items.map((item, index) => (
        <NewsCard
          key={`${item}-${index}`}
          title={item}
          featured={index === 0}
        />
      ))}

      <button
        type="button"
        className="
          mt-5
          self-start
          bg-transparent
          px-4
          text-[12px]
          font-normal
          text-[#111]
          transition
          hover:text-[#ff3b30]

          md:mt-5
          md:text-[13px]
        "
      >
        More news
      </button>

    </div>
  );
}

export default NewsList;
