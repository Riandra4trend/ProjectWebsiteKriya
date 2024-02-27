import Image from "next/image";

// Component imports
import ProductInfo from "../components/ProductInfo";
import getSession from "@/app/actions/getSession";
import clsx from "clsx";

import { prisma } from "@/lib/prisma";

export default async function ProductPage({ params }) {
  const session = await getSession();
  const getProduct = async () => {
    try {
      let products;
      if (session) {
        products = await prisma.products.findUnique({
          where: {
            id: params.id,
          },
        });
      } else {
        products = await prisma.products.findUnique({
          where: {
            id: params.id,
          },
          select: {
            id: true,
            name: true,
            image: true,
            dimension: true,
            description: true,
            detail: true,
            delivery: true,
            furniture: true,
            type: true,
          },
        });
      }

      return products;
    } catch (err) {
      console.log(err);
    }
  };
  const product = await getProduct();
  return (
    <main>
      <section
        className={clsx(
          "bg-gray-200 px-[58px] py-10 md:px-[128px] md:py-20 lg:bg- lg:flex lg:gap-16 lg:items-center lg:justify-center lg:px-16 xl:pt-[100px] xl:pb-[120px] xl:gap-[132px]",
          product?.furniture !== "lamp" || product?.type !== "FOB"
            ? ""
            : "lg:bg-transparent"
        )}
      >
        {product?.furniture === "lamp" && product?.type === "FOB" ? (
          <div className="hidden w-full absolute left-0 -z-10 lg:block">
            <div className="w-full h-auto aspect-[1920/1080] relative z-10">
              <Image
                src={product?.image[1]}
                fill={true}
                alt=""
                className="object-center object-cover"
              />
            </div>
          </div>
        ) : null}

        <div className="w-full h-auto aspect-square relative lg:shrink-0 lg:h-[400px] lg:w-auto xl:h-[500px]">
          <Image
            src={product?.image[0]}
            fill={true}
            className={clsx(
              "object-center object-cover",
              product?.furniture !== "lamp" || product?.type !== "FOB"
                ? ""
                : "lg:hidden"
            )}
            alt=""
          />
        </div>
        <div className="mt-10 lg:mt-0 lg:w-[432px] xl:w-[515px]">
          <ProductInfo product={product} />
        </div>
      </section>
      {product?.furniture === "lamp" && product?.type === "FOB" ? (
        <div className="hidden w-full lg:block">
          <div className="w-full h-auto aspect-[1080/1920] relative z-10">
            <Image
              src={product?.image[2]}
              fill={true}
              alt=""
              className="object-center object-cover"
            />
          </div>
        </div>
      ) : null}
    </main>
  );
}
