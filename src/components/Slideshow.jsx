import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { redirect } from 'next/navigation'
import Link from 'next/link'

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
        id: true,
        image: true
      },
      take: 1,
    });

    productDataByCategory.push(products[0])
  }

  return (
    <section className="flex py-11 px-[30px] bg-[#868686] overflow-auto gap-4 w-full md:px-11 lg:gap-6">
      {productDataByCategory.map((product, index) => (
      <Link href={`product/${product.id}`} key={index} className="w-[71.3vw] h-auto aspect-square relative shrink-0 md:w-[33.2vw] lg:w-[30.1vw]">
        <Image src={product.image[0]} fill={true} alt="bottom 1" />
      </Link>
      ))}
    </section>
  );
}
