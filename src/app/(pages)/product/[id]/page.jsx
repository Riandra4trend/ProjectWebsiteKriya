import Image from "next/image";

// Component imports
import ProductInfo from "../components/ProductInfo";

export default async function ProductPage({ params }) {
  const getProduct = async () => {
    try {
      const products = await prisma.products.findUnique({
        where: {
          id: params.id,
        },
      });

      return products;
    } catch (err) {
      console.log(err);
    }
  };
  const product = await getProduct();

  return (
    <main className="bg-GRAY-200 px-[58px] py-10 md:px-[128px] md:py-20 lg:flex lg:gap-16 lg:items-center lg:justify-center lg:px-16 xl:pt-[100px] xl:pb-[120px] xl:gap-[132px]">
      <div className="w-full h-auto aspect-square relative bg-purple-200 lg:shrink-0 lg:h-[400px] lg:w-auto xl:h-[500px]"></div>
      <div className="mt-10 lg:mt-0 lg:w-[432px] xl:w-[515px]">
        <ProductInfo product={product} />
      </div>

      <div className="mt-12 lg:hidden">
        <h2 className="text-[#292929] text-2xl font-inconsolata font-light w-[108px] sm:w-full md:text-3xl">
          Dimension & Details
        </h2>

        <div className="sm:flex sm:gap-20">
          <div className="mt-6">
            <h3 className="text-xl font-inconsolata font-light md:text-2xl">
              Dimension
            </h3>
            <ul className="mt-1 md:mt-3">
              <li>
                <pre className="text-sm font-inconsolata font-light md:text-base">
                  {"Length (cm)".padEnd(12)}: 25
                </pre>
              </li>
              <li>
                <pre className="text-sm font-inconsolata font-light md:text-base">
                  {"Width (cm)".padEnd(12)}: 25
                </pre>
              </li>
              <li>
                <pre className="text-sm font-inconsolata font-light md:text-base">
                  {"Height (cm)".padEnd(12)}: 140
                </pre>
              </li>
              <li>
                <pre className="text-sm font-inconsolata font-light md:text-base">
                  {"Weight (kg)".padEnd(12)}: 0.8
                </pre>
              </li>
            </ul>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-inconsolata font-light">
              Details
            </h3>
            <ul className="mt-1 md:mt-3">
              <li>
                <pre className="text-sm font-inconsolata font-light md:text-base">
                  {"Material".padEnd(9)}: Wood
                </pre>
              </li>
              <li>
                <pre className="text-sm font-inconsolata font-light md:text-base">
                  {"Body".padEnd(9)}: -
                </pre>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
