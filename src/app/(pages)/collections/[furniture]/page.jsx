import Image from "next/image";
import clsx from "clsx";

// Asset imports
import collections from "@/constants/collections.json";

// Component imports
import Slideshow from "@/components/Slideshow";
import { prisma } from "@/lib/prisma";

export default async function CollectionsPage({ params }) {
  const getProducts = async () => {
    try {
      const decoded = decodeURIComponent(params.furniture)
      const products = await prisma.products.findMany({
        where: {
          OR: [
            {
              furnitureType: decoded,
            },
            {
              name: {
                contains: decoded,
                mode: "insensitive",
              },
            },
          ],
        },
        orderBy: {
          updatedAt: "desc",
        },
        select: {
          id: true,
          name: true,
          price: true,
          image: true,
          dimension: true,
        },
        take: 12
      });

      return products;
    } catch (err) {
      console.log(err);
    }
  };
  const products = await getProducts();

  return (
    <main>
      <section className="bg-GRAY-200 w-full pt-3 pb-8 md:pt-5 md:pb-[46px] lg:pt-10 lg:pb-[60px] xl:pb-[75px] xl:pt-[80px]">
        <h3 className="font-inter text-xl font-bold w-full text-center">
          All Collections
        </h3>
        <div>
          <ul className="w-full flex overflow-auto px-[30px] gap-4 mt-5 md:px-[60px] md:mt-[70px] md:first:mt-8 lg:gap-5 lg:px-0 lg:justify-center lg:mt-[120px] lg:first:mt-[52px] xl:gap-7">
            {products.slice(0, 3).map((product, idx) => (
              <li key={idx}>
                <div className="cursor-pointer flex group overflow-hidden w-[77.7vw] h-auto aspect-[380/315] md:w-[39.9vw] lg:w-[26.3vw]">
                  <div
                    className={clsx(
                      "w-[77.7vw] transition-transform duration-200 bg-purple-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]",
                      product.image.length > 1
                        ? "group-hover:-translate-x-full"
                        : ""
                    )}
                  >
                    <Image
                      src={product.image[0]}
                      fill={true}
                      alt="Product Image"
                    />
                  </div>
                  {product.image.length > 1 && (
                    <div className="w-[77.7vw] group-hover:-translate-x-full transition-transform duration-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]">
                      <Image
                        src={product.image[1]}
                        fill={true}
                        alt="Product Image"
                      />
                    </div>
                  )}
                </div>
                <h5 className="font-inter font-semibold w-full text-lg mt-5">
                  $ {product.price}
                </h5>
                <p className="font-inter text-lg w-full">{product.name}</p>
                <p className="font-inter text-lg w-full">{product.dimension}</p>
              </li>
            ))}
          </ul>
          <ul className="w-full flex overflow-auto px-[30px] gap-4 mt-5 md:px-[60px] md:mt-[70px] md:first:mt-8 lg:gap-5 lg:px-0 lg:justify-center lg:mt-[120px] lg:first:mt-[52px] xl:gap-7">
            {products.slice(3, 6).map((product, idx) => (
              <li key={idx}>
                <div className="cursor-pointer flex group overflow-hidden w-[77.7vw] h-auto aspect-[380/315] md:w-[39.9vw] lg:w-[26.3vw]">
                  <div
                    className={clsx(
                      "w-[77.7vw] transition-transform duration-200 bg-purple-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]",
                      product.image.length > 1
                        ? "group-hover:-translate-x-full"
                        : ""
                    )}
                  >
                    <Image
                      src={product.image[0]}
                      fill={true}
                      alt="Product Image"
                    />
                  </div>
                  {product.image.length > 1 && (
                    <div className="w-[77.7vw] group-hover:-translate-x-full transition-transform duration-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]">
                      <Image
                        src={product.image[1]}
                        fill={true}
                        alt="Product Image"
                      />
                    </div>
                  )}
                </div>
                <h5 className="font-inter font-semibold w-full text-lg mt-5">
                  $ {product.price}
                </h5>
                <p className="font-inter text-lg w-full">{product.name}</p>
                <p className="font-inter text-lg w-full">{product.dimension}</p>
              </li>
            ))}
          </ul>
          <ul className="w-full flex overflow-auto px-[30px] gap-4 mt-5 md:px-[60px] md:mt-[70px] md:first:mt-8 lg:gap-5 lg:px-0 lg:justify-center lg:mt-[120px] lg:first:mt-[52px] xl:gap-7">
            {products.slice(6, 9).map((product, idx) => (
              <li key={idx}>
                <div className="cursor-pointer flex group overflow-hidden w-[77.7vw] h-auto aspect-[380/315] md:w-[39.9vw] lg:w-[26.3vw]">
                  <div
                    className={clsx(
                      "w-[77.7vw] transition-transform duration-200 bg-purple-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]",
                      product.image.length > 1
                        ? "group-hover:-translate-x-full"
                        : ""
                    )}
                  >
                    <Image
                      src={product.image[0]}
                      fill={true}
                      alt="Product Image"
                    />
                  </div>
                  {product.image.length > 1 && (
                    <div className="w-[77.7vw] group-hover:-translate-x-full transition-transform duration-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]">
                      <Image
                        src={product.image[1]}
                        fill={true}
                        alt="Product Image"
                      />
                    </div>
                  )}
                </div>
                <h5 className="font-inter font-semibold w-full text-lg mt-5">
                  $ {product.price}
                </h5>
                <p className="font-inter text-lg w-full">{product.name}</p>
                <p className="font-inter text-lg w-full">{product.dimension}</p>
              </li>
            ))}
          </ul>
          <ul className="w-full flex overflow-auto px-[30px] gap-4 mt-5 md:px-[60px] md:mt-[70px] md:first:mt-8 lg:gap-5 lg:px-0 lg:justify-center lg:mt-[120px] lg:first:mt-[52px] xl:gap-7">
            {products.slice(9, 12).map((product, idx) => (
              <li key={idx}>
                <div className="cursor-pointer flex group overflow-hidden w-[77.7vw] h-auto aspect-[380/315] md:w-[39.9vw] lg:w-[26.3vw]">
                  <div
                    className={clsx(
                      "w-[77.7vw] transition-transform duration-200 bg-purple-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]",
                      product.image.length > 1
                        ? "group-hover:-translate-x-full"
                        : ""
                    )}
                  >
                    <Image
                      src={product.image[0]}
                      fill={true}
                      alt="Product Image"
                    />
                  </div>
                  {product.image.length > 1 && (
                    <div className="w-[77.7vw] group-hover:-translate-x-full transition-transform duration-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]">
                      <Image
                        src={product.image[1]}
                        fill={true}
                        alt="Product Image"
                      />
                    </div>
                  )}
                </div>
                <h5 className="font-inter font-semibold w-full text-lg mt-5">
                  $ {product.price}
                </h5>
                <p className="font-inter text-lg w-full">{product.name}</p>
                <p className="font-inter text-lg w-full">{product.dimension}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Slideshow />
    </main>
  );
}
