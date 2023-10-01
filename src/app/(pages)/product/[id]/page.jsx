import Image from "next/image";

// Component imports
import ProductInfo from "../components/ProductInfo";
import getSession from "@/app/actions/getSession";

export default async function ProductPage({ params }) {
  const session = await getSession();
  const getProduct = async () => {
    try {
      let products
      if(session) {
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
            delivery: true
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
    <main className="bg-GRAY-200 px-[58px] py-10 md:px-[128px] md:py-20 lg:flex lg:gap-16 lg:items-center lg:justify-center lg:px-16 xl:pt-[100px] xl:pb-[120px] xl:gap-[132px]">
      <div className="w-full h-auto aspect-square relative bg-GRAY-200 lg:shrink-0 lg:h-[400px] lg:w-auto xl:h-[500px]"></div>
      <div className="mt-10 lg:mt-0 lg:w-[432px] xl:w-[515px]">
        <ProductInfo product={product} />
      </div>
    </main>
  );
}
