"use client";

import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { useEffect, useState } from "react";

// Asset imports
import RightArrow from "@/assets/icons/footer/arrow-right.svg";

export default function ProductsSection({ products }) {
  // Component states
  const [maxPage, setMaxPage] = useState(Math.ceil(products.length / 12));
  const [showingProducts, setShowingProducts] = useState(products.slice(0, 12));
  const [currPage, setCurrPage] = useState(1);

  useEffect(() => {
    setShowingProducts(products.slice(12 * (currPage - 1), 12 * currPage));
  }, [currPage, products]);

  useEffect(() => {
    if (window?.innerWidth < 1024) {
      setShowingProducts(products);
    }
  }, [products]);

  return (
    <section className="bg-GRAY-200 w-full pt-3 pb-8 md:pt-5 md:pb-[46px] lg:pt-10 lg:pb-[60px] xl:pb-[75px] xl:pt-[80px]">
      <h3 className="font-inter text-xl font-bold w-full text-center">
        All Collections
      </h3>
      <div>
        {Array(Math.min(4, Math.ceil(showingProducts.length / 3)))
          .fill()
          .map((_, idx) => (
            <ul
              key={idx}
              className="w-full flex overflow-auto px-[30px] gap-4 mt-5 md:px-[60px] md:mt-[70px] md:first:mt-8 lg:gap-5 lg:px-0 lg:justify-center lg:mt-[120px] lg:first:mt-[52px] xl:gap-7"
            >
              {showingProducts
                .slice(3 * idx, 3 * (idx + 1))
                .map((product, idx) => (
                  <li key={idx}>
                    <Link href={`/product/${product.id}`}>
                      <div className="cursor-pointer flex group overflow-hidden w-[77.7vw] h-auto aspect-[380/315] md:w-[39.9vw] lg:w-[26.3vw]">
                        <div
                          className={clsx(
                            "w-[77.7vw] shrink-0 transition-transform duration-200 bg-GRAY-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]",
                            product.image.length > 1
                              ? "group-hover:-translate-x-full"
                              : ""
                          )}
                        >
                          <Image
                            className="scale-110 hover:scale-100 transition-all duration-200"
                            src={product.image[0]}
                            fill={true}
                            alt="Product Image"
                          />
                        </div>
                        {product.image.length > 1 && (
                          <div className="w-[77.7vw] shrink-0 group-hover:-translate-x-full transition-transform duration-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]">
                            <Image
                              src={product.image[1]}
                              fill={true}
                              alt="Product Image"
                            />
                          </div>
                        )}
                      </div>
                    </Link>
                    
                    <h5 className="font-inter font-semibold w-full text-lg mt-5">
                    {product.price ? `$ ${product.price}` : ''}
                    </h5>
                    <p className="font-inter text-lg w-full">{product.name}</p>
                    <p className="font-inter text-lg w-full">
                      {product.dimension}
                    </p>
                  </li>
                ))}
            </ul>
          ))}
      </div>

      {/* Pagination */}
      <div className="hidden items-center gap-4 mx-auto w-fit mt-12 lg:flex">
        <button
          className="rounded-full bg-[#C9C9C9] hover:bg-opacity-50 py-2 pl-[7px] pr-[9px]"
          onClick={() => {
            console.log(products.slice(0 * currPage, 12 * currPage));
            if (currPage > 1) {
              setCurrPage(currPage - 1);
            }
          }}
        >
          <div className="w-[19px] h-[19px] relative rotate-180">
            <Image src={RightArrow} fill={true} alt="" />
          </div>
        </button>

        {Array(maxPage)
          .fill()
          .map((_, idx) => (
            <button
              key={idx}
              className={clsx(
                "rounded-full hover:bg-opacity-50 w-[35px] h-auto aspect-square",
                idx === currPage - 1 ? "bg-BLUE-400 text-white" : "bg-white"
              )}
              onClick={() => setCurrPage(idx + 1)}
            >
              {idx + 1}
            </button>
          ))}

        <button
          className="rounded-full bg-[#C9C9C9] hover:bg-opacity-50 py-2 pl-[9px] pr-[7px]"
          onClick={() => {
            if (currPage < maxPage) {
              setCurrPage(currPage + 1);
            }
          }}
        >
          <div className="w-[19px] h-[19px] relative">
            <Image src={RightArrow} fill={true} alt="" />
          </div>
        </button>
      </div>
    </section>
  );
}
