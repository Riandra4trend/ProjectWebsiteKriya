import Image from "next/image";

// Asset imports
import MiddleImage from "@/assets/images/landing/middle-img.png";

export default function MiddleSection() {
  return (
    <section className="flex flex-col w-full items-start bg-[#CECECE] pt-11 px-8 pb-8 md:pt-[77px] md:px-[60px] md:pb-[97px] md:flex-row lg:p-0">
      <div className="w-[43vw] h-auto aspect-square relative shrink-0 lg:h-[831px] lg:aspect-auto lg:w-[55vw] xl:w-[59.2vw]">
        <Image
          className="lg:object-cover"
          src={MiddleImage}
          fill={true}
          alt="middle section image"
        />
      </div>

      <div className="order-first mb-4 md:mb-0 md:pl-4 md:order-last lg:pt-12 lg:pl-[50px] lg:pr-[6vw] xl:pl-[70px] xl:pr-[8vw]">
        <h2 className="font-inconsolata font-light text-4xl lg:text-5xl">
          Hanging Lamp.
        </h2>
        <p className="mt-4 font-inconsolata text-xl font-light underline md:text-justify md:mt-5 lg:text-3xl lg:mt-12">
          Introducing the &quot;Artisan Glow&quot; Collection by Kriya:
          Aesthetic, Simple, and High-Quality Lighting
        </p>
        <p className="mt-4 font-inconsolata font-light text-lg md:text-justify md:text-base md:mt-5 lg:text-2xl lg:mt-12">
          Illuminate your surroundings with the captivating &quot;Artisan
          Glow&quot; collection, brought to you by Kriya, a renowned artisanal
          company. Our exclusive range of lighting fixtures embodies the perfect
          fusion of aesthetics, simplicity, and uncompromising quality.
        </p>
      </div>
    </section>
  );
}
