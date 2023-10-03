import { prisma } from "@/lib/prisma";

// Component imports
import Slideshow from "@/components/Slideshow";
import Description from "./components/Description";
import ProductsSection from "./components/ProductsSection";
import getSession from "@/app/actions/getSession";

export default async function CollectionsPage({ params }) {
  const session = await getSession();

  const getProducts = async () => {
    try {
      const decoded = decodeURIComponent(params.furniture);
      let products;
      if (session) {
        products = await prisma.products.findMany({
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
        });
      } else {
        products = await prisma.products.findMany({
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
            image: true,
            dimension: true,
          },
        });
      }

      return products;
    } catch (err) {
      console.log(err);
    }
  };

  const products = await getProducts();

  const getPreviews = async () => {
    try {
      const decoded = decodeURIComponent(params.furniture);
      const previews = await prisma.previews.findFirst({
        where: {
          name: products.furnitureType
        },
      });

      return previews;
    } catch (err) {
      console.log(err);
    }
  };
  
  const preview = await getPreviews();

  return (
    <main>
      <Description
        imageURL={preview.image}
        collectionName={preview.name.toUpperCase()}
        collectionTitle={preview.description}
        collectionDescription={preview.detail}
      />

      <ProductsSection products={[...products, ...products.reverse()]} />

      <Slideshow />
    </main>
  );
}
