import { prisma } from "@/lib/prisma";

// Component imports
import Slideshow from "@/components/Slideshow";
import Description from "./components/Description";
import ProductsSection from "./components/ProductsSection";
import getSession from "@/app/actions/getSession";

export default async function CollectionsPage({ params }) {
  try {
    const session = await getSession();

    const getProducts = async () => {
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
            furnitureType: true,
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
            furnitureType: true,
            dimension: true,
          },
        });
      }

      return products;
    };

    const products = await getProducts();
    const getPreview = async () => {
      const previews = await prisma.previews.findMany({
       select:{
          image: true,
          name: true,
          description: true,
          detail: true,
       }
      });

      return previews;
    };
    
    const previews = await getPreview();
    if (products.length === 0) {
      // Handle case where no products are found
      return (
        <main className="flex flex-col items-center bg-[#D9D9D9]">
          <Description
            imageURL={previews[0].image}
            collectionName={previews[0].name.toUpperCase()}
            collectionTitle={previews[0].description}
            collectionDescription={previews[0].detail}
          />
          <h1 className="text-4xl pb-40 pt-60 font-bold">No Product</h1>
          <ProductsSection products={[...products]} />
          <Slideshow />
        </main>
      );
    }

    const getPreviews = async () => {
      const previews = await prisma.previews.findFirst({
        where: {
          name: products[0].furnitureType,
        },
      });

      return previews;
    };
    const preview = await getPreviews();


    if (!preview || !preview.image || !preview.name) {
      // Handle case where no preview or missing properties
      return (
        <main>
      <Description
        imageURL={preview.image}
        collectionName={preview.name.toUpperCase()}
        collectionTitle={preview.description}
        collectionDescription={preview.detail}
      />

      <ProductsSection products={[...products]} />

      <Slideshow />
    </main>
      );
    }

    return (
      <main>
        <Description
          imageURL={preview.image}
          collectionName={preview.name.toUpperCase()}
          collectionTitle={preview.description}
          collectionDescription={preview.detail}
        />

        <ProductsSection products={[...products]} />

        <Slideshow />
      </main>
    );
  } catch (error) {
    console.error(error);
    // Handle other errors here
    return (
      <main>
        <p>An error occurred. Please try again later.</p>
      </main>
    );
  }
}
