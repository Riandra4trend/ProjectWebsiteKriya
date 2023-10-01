"use client";

import { useState } from "react";

// Constants
const TEXTS = ["description", "detail", "delivery"];

export default function ProductInfo({ product }) {
  // Component states
  const [text, setText] = useState(TEXTS[0]);

  return (
    <div>
      <h1 className="font-inconsolata font-medium text-2xl md:text-3xl xl:text-4xl">
        {product.name}
      </h1>
      <div className="flex flex-col">
        <ul className="flex mt-1 gap-4 md:mt-3 xl:mt-6">
          {TEXTS.map((val, idx) => (
            <li
              key={idx}
              style={{
                color: text === val ? "black" : "#292929",
                fontWeight: text === val ? 400 : 300,
              }}
              onClick={() => setText(val)}
              className="uppercase text-xs font-inconsolata font-light cursor-pointer text-[#292929] hover:opacity-50 md:text-sm xl:text-xl"
            >
              {val}
            </li>
          ))}
        </ul>
        <p className="text-sm font-inconsolata font-light mt-1 md:text-base xl:text-2xl">
          {product.price ? `$ ${product.price}` : ''}
        </p>
        <div className="w-full h-[1px] bg-black mt-4" />
      </div>

      <p className="mt-5 text-sm font-inconsolata font-light w-full md:text-base xl:text-2xl xl:mt-8">
        {product[text]}
      </p>
      <div className="w-full flex justify-between mt-5 xl:mt-8">
        <p className="text-xs font-inconsolata font-light md:text-sm xl:text-xl">
          Size
        </p>
        <p className="text-xs font-inconsolata font-light md:text-sm xl:text-xl">
          {product.dimension}
        </p>
      </div>
      <div className="w-full h-[1px] bg-black mt-0.5" />
    </div>
  );
}
