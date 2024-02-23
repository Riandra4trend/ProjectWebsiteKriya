"use client";

import Link from "next/link";
import Image from "next/image";

// Asset imports
import ArrowRight from "@/assets/icons/navbar/arrow-right.svg";

// Data imports
import collections from "./constants/collections.json";
import { useState } from "react";

export default function MobileCollection({ flow, changeFlow, handleClose }) {
  const [colType, setColType] = useState(collections[0].title);

  // Change collection flow
  const moveNextFlow = (type) => {
    changeFlow(2);
    setColType(type);
  };

  return (
    <div
      className="overflow-hidden w-full transition-transform"
      style={{
        transform: flow >= 1 ? "translateX(-100%)" : "translateX(0)",
      }}
    >
      <button
        className="flex w-[140px] items-center justify-between mt-8 pl-[38px] pr-[33px] md:px-12 md:mt-16 md:w-[240px]"
        onClick={() => changeFlow(flow - 1)}
      >
        <div className="rotate-180 w-2.5 h-[14px] relative md:w-6 md:h-[27px]">
          <Image src={ArrowRight} fill={true} alt="home" />
        </div>
        <p className="text-white font-poppins font-light text-lg md:text-3xl">
          Back
        </p>
      </button>

      <div className="w-full flex overflow-hidden">
        <ul
          style={{
            transform: flow <= 1 ? "translateX(0)" : "translateX(-100%)",
          }}
          className="pb-14 pl-[38px] pr-[33px] shrink-0 w-full transition-transform md:px-12"
        >
          {collections.map((nav, idx) => (
            <button
              key={idx}
              className="flex w-full items-center justify-between mt-10 md:mt-16"
              onClick={() => moveNextFlow(nav.title)}
            >
              <p className="text-white font-poppins font-light text-xl md:text-4xl">
                {nav.title}
              </p>
              <div className="w-2.5 h-[18px] relative md:w-6 md:h-[31px]">
                <Image src={ArrowRight} fill={true} alt="home" />
              </div>
            </button>
          ))}
        </ul>

        <ul
          style={{
            transform: flow === 2 ? "translateX(-100%)" : "translateX(0)",
          }}
          className="pt-10 pb-14 pl-[38px] pr-[33px] shrink-0 w-full transition-transform md:px-12"
        >
          {collections.filter(col => col.title === colType)[0].items.map((nav, idx) => (
            <Link
              key={idx}
              className="flex w-full items-center justify-between first:mt-0 mt-10 md:mt-16"
              href={`/collections/${nav.toLowerCase().split().join("-")}`}
              onClick={handleClose}
              >
              <p className="text-white font-poppins font-light text-xl md:text-4xl">
                {nav}
              </p>
              <div className="w-2.5 h-[18px] relative md:w-6 md:h-[31px]">
                <Image src={ArrowRight} fill={true} alt="home" />
              </div>
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
}
