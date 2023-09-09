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
    <main className="bg-GRAY-200 px-[58px] py-10">
      <div className="w-full h-auto aspect-square relative bg-purple-200"></div>
      <div className="mt-10">
        <ProductInfo product={product} />
      </div>

      <div className="mt-12">
        <h2 className="text-[#292929] text-2xl font-inconsolata font-light">
          Dimension
          <br />& Details
        </h2>

        <h3 className="mt-3.5 text-xl font-inconsolata font-light">
          Dimension
        </h3>
        <ul className="mt-1">
          <li>
            <pre className="text-sm font-inconsolata font-light">
              {"Length (cm)".padEnd(12)}: 25
            </pre>
          </li>
          <li>
            <pre className="text-sm font-inconsolata font-light">
              {"Width (cm)".padEnd(12)}: 25
            </pre>
          </li>
          <li>
            <pre className="text-sm font-inconsolata font-light">
              {"Height (cm)".padEnd(12)}: 140
            </pre>
          </li>
          <li>
            <pre className="text-sm font-inconsolata font-light">
              {"Weight (kg)".padEnd(12)}: 0.8
            </pre>
          </li>
        </ul>

        <h3 className="mt-6 text-xl font-inconsolata font-light">Details</h3>
        <ul className="mt-1">
          <li>
            <pre className="text-sm font-inconsolata font-light">
              {"Material".padEnd(9)}: Wood
            </pre>
          </li>
          <li>
            <pre className="text-sm font-inconsolata font-light">
              {"Body".padEnd(9)}: -
            </pre>
          </li>
        </ul>
      </div>
    </main>
  );
}
