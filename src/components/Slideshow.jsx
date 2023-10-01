import Image from "next/image";
import { prisma } from "@/lib/prisma";

export default async function BottomSection() {
  const getCategories = await prisma.previews.findMany({
    select: {
      name: true,
    },
  });

  const productDataByCategory = [];

  for (const category of getCategories) {
    const products = await prisma.products.findMany({
      where: {
        furnitureType: category.name,
      },
      select: {
        image: true
      },
      take: 1,
    });

    productDataByCategory.push(products[0].image[0])
  }

  return (
    <section className="flex py-11 px-[30px] bg-[#868686] overflow-auto gap-4 w-full md:px-11 lg:gap-6">
      {productDataByCategory.map((image, index) => (
      <div key={index} className="w-[71.3vw] h-auto aspect-square relative shrink-0 md:w-[33.2vw] lg:w-[30.1vw]">
        <Image src={image} fill={true} alt="bottom 1" />
      </div>
      ))}
    </section>
  );
}
