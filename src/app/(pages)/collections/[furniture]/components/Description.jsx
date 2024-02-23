import Image from "next/image";

// Asset imports
import MiddleImage from "@/assets/images/kursi-2.png";

export default function MiddleSection({
  imageURL,
  collectionName,
  collectionTitle,
  collectionDescription,
}) {
  return (
    <section className="flex flex-col w-full items-start bg-GRAY-400 pt-11 px-8 pb-8 md:pt-[77px] md:px-[60px] md:pb-[97px] md:flex-row lg:p-0">
      <div className="order-first mb-4 md:mb-0 md:pl-4 lg:pt-12 lg:pl-[50px] lg:pr-[6vw] xl:pl-[70px] xl:pr-[8vw]">
        <h2 className="font-inconsolata font-light text-4xl lg:text-5xl">
          {collectionName}
        </h2>
        <p className="mt-4 font-inconsolata text-xl font-light underline md:text-justify md:mt-5 lg:text-3xl lg:mt-12">
          {collectionTitle}
        </p>
        <p className="mt-4 font-inconsolata font-light text-lg md:text-justify md:text-base md:mt-5 lg:text-xl lg:mt-12">
          {collectionDescription}
        </p>
      </div>

      <div className="w-[43vw] h-auto aspect-square relative shrink-0 lg:h-[731px] lg:aspect-auto lg:w-[55vw] xl:w-[55.2vw]">
        <Image
          className="lg:object-cover"
          src={imageURL || MiddleImage}
          fill={true}
          alt="middle section image"
        />
      </div>
    </section>
  );
}
