"use client";

import { useState } from "react";

// Constants
const TEXTS = ["description", "detail", "delivery"];

export default function ProductInfo({ product }) {
  // Component states
  const [text, setText] = useState(TEXTS[0]);

  return (
    <div>
      <h1 className="font-inconsolata font-light text-2xl">{product.name}</h1>
      <div className="flex flex-col">
        <ul className="flex mt-1 gap-4">
          {TEXTS.map((val, idx) => (
            <li
              key={idx}
              style={{
                color: text === val ? "black" : "#292929",
                fontWeight: text === val ? 400 : 300,
              }}
              onClick={() => setText(val)}
              className="uppercase text-xs font-inconsolata font-light cursor-pointer text-[#292929]"
            >
              {val}
            </li>
          ))}
        </ul>
        <p className="text-sm font-inconsolata font-light mt-1">
          ${product.price}
        </p>
        <div className="w-full h-[1px] bg-black mt-4" />
      </div>

      <p className="mt-5 text-sm font-inconsolata font-light w-full">
        {product[text]}
      </p>
      <div className="w-full flex justify-between mt-5">
        <p className="text-xs font-inconsolata font-light">Size</p>
        <p className="text-xs font-inconsolata font-light">
          {product.dimension}
        </p>
      </div>
      <div className="w-full h-[1px] bg-black mt-0.5" />
    </div>
  );
}
