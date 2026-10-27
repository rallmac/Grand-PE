import React from "react";

function NewsCard({ title, featured }) {
  return (
    <article
      className={
        featured
          ? `
            border-b
            border-gray-300
            border-l-[4px]
            border-l-[#ff3b30]
            px-4
            pb-6
            pt-0
            md:px-4
            md:pb-6
            md:pt-0
          `
          : `
            hidden
            border-b
            border-gray-300
            px-4
            py-6
            md:block
          `
      }
    >
      <p
        className={
          featured
            ? `
              max-w-[470px]
              text-[17px]
              font-bold
              uppercase
              leading-[1.18]
              tracking-[-0.3px]
              text-[#111]
              md:text-[20px]
              md:leading-[1.2]
            `
            : `
              max-w-[470px]
              text-[16px]
              font-normal
              leading-[1.3]
              tracking-[0.1px]
              text-[#777]
              md:text-[19px]
              md:leading-[1.25]
            `
        }
      >
        {title}
      </p>
    </article>
  );
}

export default NewsCard;
