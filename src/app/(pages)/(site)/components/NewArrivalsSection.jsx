import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";


function shuffle(array) {
  let currentIndex = array.length,  randomIndex;

  // While there remain elements to shuffle...
  while (currentIndex !== 0) {

    // Pick a remaining element...
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
}

export default function NewArrivalsSection({ products }) {
  
  const shuffledProducts = shuffle(products.slice());
  return (
    <section className="bg-GRAY-200 w-full pt-3 pb-8 md:pt-5 md:pb-[46px] lg:pt-10 lg:pb-[60px] xl:pb-[75px] xl:pt-[80px]">
      <h3 className="font-inconsolata text-xl font-semibold w-full text-center">
        New Arrivals
      </h3>
      <ul className="w-full flex overflow-auto px-[30px] gap-4 mt-5 md:px-[60px] lg:gap-5 lg:px-0 lg:justify-center xl:gap-7">
        {shuffledProducts?.slice(0, 3).map((product, idx) => (
          <li key={idx}>
            <Link href={`/product/${product.id}`}>
              <div className="cursor-pointer flex group overflow-hidden w-[77.7vw] h-auto aspect-[380/315] md:w-[39.9vw] lg:w-[26.3vw]">
                <div
                  className={clsx(
                    "w-[77.7vw] shrink-0 transition-transform duration-200 bg-purple-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]",
                    product.image.length > 1
                      ? "group-hover:-translate-x-full"
                      : ""
                  )}
                >
                  <Image
                    className="scale-110 hover:scale-100 transition-all duration-200"
                    src={product.image[0]}
                    fill={true}
                    alt="Product Image"
                  />
                </div>
                {product.image.length > 1 && (
                  <div className="w-[77.7vw] shrink-0 group-hover:-translate-x-full transition-transform duration-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]">
                    <Image
                      src={product.image[1]}
                      fill={true}
                      alt="Product Image"
                    />
                  </div>
                )}
              </div>
            </Link>
            <h5 className="font-inter font-semibold mt-5 w-full text-center">
              {product.name}
            </h5>
            <p className="font-inter text-sm mt-2 w-full text-center">
              {product.price ? `$${product.price}` : ""}
            </p>
          </li>
        ))}
      </ul>

      <ul className="w-full overflow-auto mt-3 flex px-[30px] gap-4 md:px-[60px] md:mt-[46px] lg:justify-center lg:px-0 lg:gap-5 lg:mt-[60px] xl:mt-[72px] xl:gap-7">
        {shuffledProducts?.slice(3, 6).map((product, idx) => (
          <li key={idx}>
            <Link href={`/product/${product.id}`}>
              <div className="cursor-pointer flex group overflow-hidden w-[77.7vw] h-auto aspect-[380/315] md:w-[39.9vw] lg:w-[26.3vw]">
                <div
                  className={clsx(
                    "w-[77.7vw] shrink-0 transition-transform duration-200 bg-purple-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]",
                    product.image.length > 1
                      ? "group-hover:-translate-x-full"
                      : ""
                  )}
                >
                  <Image
                    className="scale-110 hover:scale-100 transition-all duration-200"
                    src={product.image[0]}
                    fill={true}
                    alt="Product Image"
                  />
                </div>
                {product.image.length > 1 && (
                  <div className="w-[77.7vw] shrink-0 group-hover:-translate-x-full transition-transform duration-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]">
                    <Image
                      src={product.image[1]}
                      fill={true}
                      alt="Product Image"
                    />
                  </div>
                )}
              </div>
            </Link>
            <h5 className="font-inter font-semibold mt-5 w-full text-center">
              {product.name}
            </h5>
            <p className="font-inter text-sm mt-2 w-full text-center">
              {product.price ? `$${product.price}` : ""}
            </p>
          </li>
        ))}
      </ul>

      <ul className="w-full overflow-auto mt-3 flex px-[30px] gap-4 md:px-[60px] md:mt-[46px] lg:justify-center lg:px-0 lg:gap-5 lg:mt-[60px] xl:mt-[72px] xl:gap-7">
        {shuffledProducts?.slice(6, 9).map((product, idx) => (
          <li key={idx}>
            <Link href={`/product/${product.id}`}>
              <div className="cursor-pointer flex group overflow-hidden w-[77.7vw] h-auto aspect-[380/315] md:w-[39.9vw] lg:w-[26.3vw]">
                <div
                  className={clsx(
                    "w-[77.7vw] shrink-0 transition-transform duration-200 bg-purple-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]",
                    product.image.length > 1
                      ? "group-hover:-translate-x-full"
                      : ""
                  )}
                >
                  <Image
                    className="scale-110 hover:scale-100 transition-all duration-200"
                    src={product.image[0]}
                    fill={true}
                    alt="Product Image"
                  />
                </div>
                {product.image.length > 1 && (
                  <div className="w-[77.7vw] shrink-0 group-hover:-translate-x-full transition-transform duration-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]">
                    <Image
                      src={product.image[1]}
                      fill={true}
                      alt="Product Image"
                    />
                  </div>
                )}
              </div>
            </Link>
            <h5 className="font-inter font-semibold mt-5 w-full text-center">
              {product.name}
            </h5>
            <p className="font-inter text-sm mt-2 w-full text-center">
              {product.price ? `$${product.price}` : ""}
            </p>
          </li>
        ))}
      </ul>

      <ul className="w-full overflow-auto mt-3 flex px-[30px] gap-4 md:px-[60px] md:mt-[46px] lg:justify-center lg:px-0 lg:gap-5 lg:mt-[60px] xl:mt-[72px] xl:gap-7">
        {shuffledProducts?.slice(9, 12).map((product, idx) => (
          <li key={idx}>
            <Link href={`/product/${product.id}`}>
              <div className="cursor-pointer flex group overflow-hidden w-[77.7vw] h-auto aspect-[380/315] md:w-[39.9vw] lg:w-[26.3vw]">
                <div
                  className={clsx(
                    "w-[77.7vw] shrink-0 transition-transform duration-200 bg-purple-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]",
                    product.image.length > 1
                      ? "group-hover:-translate-x-full"
                      : ""
                  )}
                >
                  <Image
                    className="scale-110 hover:scale-100 transition-all duration-200"
                    src={product.image[0]}
                    fill={true}
                    alt="Product Image"
                  />
                </div>
                {product.image.length > 1 && (
                  <div className="w-[77.7vw] shrink-0 group-hover:-translate-x-full transition-transform duration-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]">
                    <Image
                      src={product.image[1]}
                      fill={true}
                      alt="Product Image"
                    />
                  </div>
                )}
              </div>
            </Link>
            <h5 className="font-inter font-semibold mt-5 w-full text-center">
              {product.name}
            </h5>
            <p className="font-inter text-sm mt-2 w-full text-center">
              {product.price ? `$${product.price}` : ""}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
