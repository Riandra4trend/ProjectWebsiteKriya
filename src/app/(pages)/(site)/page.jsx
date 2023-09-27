import HeaderSection from "./components/HeaderSection";
import MiddleSection from "./components/MiddleSection";
import NewArrivalsSection from "./components/NewArrivalsSection";
import Slideshow from "@/components/Slideshow";

import { prisma } from "@/lib/prisma";

export default async function Home() {
  const getProducts = async () => {
    try {
      const productsCount = await prisma.products.count();
      const products = await prisma.products.findMany({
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
