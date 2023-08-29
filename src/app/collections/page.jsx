import Image from "next/image";

// Asset imports
import collections from "@/constants/collections.json";

// Component imports
import Slideshow from "@/components/Slideshow";

export default function CollectionsPage() {
  const mappedCollections = [[], [], [], []];
  collections
    .slice(0, 12)
    .forEach((collection, idx) =>
      mappedCollections[Math.floor(idx / 3)].push(collection)
    );

    

  return (
    <main>
      <section className="bg-GRAY-200 w-full pt-3 pb-8 md:pt-5 md:pb-[46px] lg:pt-10 lg:pb-[60px] xl:pb-[75px] xl:pt-[80px]">
        <h3 className="font-inter text-xl font-bold w-full text-center">
          All Collections
        </h3>
        <div>
          {mappedCollections.map((collections, idx) => (
            <ul
              key={idx}
              className="w-full flex overflow-auto px-[30px] gap-4 mt-5 md:px-[60px] md:mt-[70px] md:first:mt-8 lg:gap-5 lg:px-0 lg:justify-center lg:mt-[120px] lg:first:mt-[52px] xl:gap-7"
            >
              {collections.map((collection, idx) => (
                <li key={idx}>
                  <div className="w-[77.7vw] bg-purple-200 h-auto aspect-[380/315] relative md:w-[39.9vw] lg:w-[26.3vw]"></div>
                  <h5 className="font-inter font-semibold w-full text-lg mt-5">
                    $ {collection.price}
                  </h5>
                  <p className="font-inter text-lg w-full">
                    {collection.title}
                  </p>
                  <p className="font-inter text-lg w-full">
                    {collection.dimension}
                  </p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>
      <Slideshow />
    </main>
  );
}
