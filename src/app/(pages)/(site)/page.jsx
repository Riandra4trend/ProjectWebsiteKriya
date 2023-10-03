import HeaderSection from "./components/HeaderSection";
import MiddleSection from "./components/MiddleSection";
import NewArrivalsSection from "./components/NewArrivalsSection";
import Slideshow from "@/components/Slideshow";

import { prisma } from "@/lib/prisma";
import getSession from "@/app/actions/getSession";

export default async function Home() {
  const session = await getSession();
  const getProducts = async () => {
    if (session) {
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
    } else {
      const products = await prisma.products.findMany({
        orderBy: {
          updatedAt: "desc",
        },
        select : {
          id: true,
          name: true,
          image: true
        }
      });

      return products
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
