import Image from "next/image";

// Asset imports
import Product1 from "@/assets/images/landing/new-arrivals/product1.png";
import Product2 from "@/assets/images/landing/new-arrivals/product2.png";
import Product3 from "@/assets/images/landing/new-arrivals/product3.png";
import Product4 from "@/assets/images/landing/new-arrivals/product4.png";
import Product5 from "@/assets/images/landing/new-arrivals/product5.png";
import Product6 from "@/assets/images/landing/new-arrivals/product6.png";
import Product7 from "@/assets/images/landing/new-arrivals/product7.png";
import Product8 from "@/assets/images/landing/new-arrivals/product8.png";
import Product9 from "@/assets/images/landing/new-arrivals/product9.png";
import Product10 from "@/assets/images/landing/new-arrivals/product10.png";
import Product11 from "@/assets/images/landing/new-arrivals/product11.png";
import Product12 from "@/assets/images/landing/new-arrivals/product12.png";

export default function NewArrivalsSection({ products }) {
  return (
    <section className="bg-GRAY-200 w-full pt-3 pb-8 md:pt-5 md:pb-[46px] lg:pt-10 lg:pb-[60px] xl:pb-[75px] xl:pt-[80px]">
      <h3 className="font-inconsolata text-xl font-semibold w-full text-center">
        New Arrivals
      </h3>
      <ul className="w-full flex overflow-auto px-[30px] gap-4 mt-5 md:px-[60px] lg:gap-5 lg:px-0 lg:justify-center xl:gap-7">
        {products.slice(0, 3).map((product, idx) => (
          <li key={idx}>
            <div className="w-[77.7vw] h-auto aspect-[380/315] relative md:w-[39.9vw] lg:w-[26.3vw]">
              <Image src={product.image[0]} fill={true} alt="product 1" />
            </div>
            <h5 className="font-inter font-semibold mt-5 w-full text-center">
              {product.name}
            </h5>
            <p className="font-inter text-sm mt-2 w-full text-center">
              ${product.price}
            </p>
          </li>
        ))}
      </ul>

      <ul className="w-full overflow-auto mt-3 flex px-[30px] gap-4 md:px-[60px] md:mt-[46px] lg:justify-center lg:px-0 lg:gap-5 lg:mt-[60px] xl:mt-[72px] xl:gap-7">
        {products.slice(3, 6).map((product, idx) => (
          <li key={idx}>
            <div className="w-[77.7vw] h-auto aspect-[380/315] relative md:w-[39.9vw] lg:w-[26.3vw]">
              <Image src={product.image[0]} fill={true} alt="product 1" />
            </div>
            <h5 className="font-inter font-semibold mt-5 w-full text-center">
              {product.name}
            </h5>
            <p className="font-inter text-sm mt-2 w-full text-center">
              ${product.price}
            </p>
          </li>
        ))}
      </ul>

      <ul className="w-full overflow-auto mt-3 flex px-[30px] gap-4 md:px-[60px] md:mt-[46px] lg:justify-center lg:px-0 lg:gap-5 lg:mt-[60px] xl:mt-[72px] xl:gap-7">
        {products.slice(6, 9).map((product, idx) => (
          <li key={idx}>
            <div className="w-[77.7vw] h-auto aspect-[380/315] relative md:w-[39.9vw] lg:w-[26.3vw]">
              <Image src={product.image[0]} fill={true} alt="product 1" />
            </div>
            <h5 className="font-inter font-semibold mt-5 w-full text-center">
              {product.name}
            </h5>
            <p className="font-inter text-sm mt-2 w-full text-center">
              ${product.price}
            </p>
          </li>
        ))}
      </ul>

      <ul className="w-full overflow-auto mt-3 flex px-[30px] gap-4 md:px-[60px] md:mt-[46px] lg:justify-center lg:px-0 lg:gap-5 lg:mt-[60px] xl:mt-[72px] xl:gap-7">
        {products.slice(9, 12).map((product, idx) => (
          <li key={idx}>
            <div className="w-[77.7vw] h-auto aspect-[380/315] relative md:w-[39.9vw] lg:w-[26.3vw]">
              <Image src={product.image[0]} fill={true} alt="product 1" />
            </div>
            <h5 className="font-inter font-semibold mt-5 w-full text-center">
              {product.name}
            </h5>
            <p className="font-inter text-sm mt-2 w-full text-center">
              ${product.price}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
