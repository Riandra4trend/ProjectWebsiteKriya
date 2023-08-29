import HeaderSection from "@/app/(site)/components/HeaderSection";
import MiddleSection from "@/app/(site)/components/MiddleSection";
import NewArrivalsSection from "./components/NewArrivalsSection";
import Slideshow from "@/components/Slideshow";

import { prisma } from "@/lib/prisma";

export default async function Home() {
  const getProducts = async () => {
    try {
      const productsCount = await prisma.products.count();
      const skip = Math.floor(Math.random() * productsCount);
      const products = await prisma.products.findMany({
        take: 12,
        skip: skip,
        orderBy: {
          updatedAt: "desc",
        },
        select : {
          id: true,
          name: true,
          price: true,
          image: true
        }
      });

      return products
    } catch (err) {
      console.log(err);
    }
  };

  const products = await getProducts();

  return (
    <main>
      <HeaderSection />
      <MiddleSection />
      <NewArrivalsSection products={products} />
      <Slideshow />
    </main>
  );
}
