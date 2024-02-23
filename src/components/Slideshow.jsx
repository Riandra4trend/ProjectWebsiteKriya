import Image from "next/image";
import { prisma } from "@/lib/prisma";
import Link from 'next/link';

// Function to generate a random index within a given range
function getRandomIndex(max) {
  return Math.floor(Math.random() * max);
}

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
        furnitureType: true,
        image: true
      },
    });

    // Check if there are products in this category
    if (products.length > 0) {
      // Generate a random index to select a product from the category
      const randomIndex = getRandomIndex(products.length);
      productDataByCategory.push(products[randomIndex]);
    }
  }

  return (
    <section className="flex py-11 px-[30px] bg-[#868686] overflow-auto gap-4 w-full md:px-11 lg:gap-6">
      {productDataByCategory.map((product, index) => (
        <Link href={`../collections/${product.furnitureType}`} key={index} className="w-[71.3vw] h-auto aspect-square relative shrink-0 md:w-[33.2vw] lg:w-[30.1vw]">
          <Image src={product.image[0]} fill={true} alt={`bottom-${index + 1}`} />
        </Link>
      ))}
    </section>
  );
}
