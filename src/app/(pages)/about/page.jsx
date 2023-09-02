"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import About1 from "@/assets/images/about/about-1.png";
import About2 from "@/assets/images/about/about-2.png";

const About = () => {
  const [more, setMore] = useState(false);

  return (
    <div className="bg-GRAY-200 pt-5 pb-20">
      <div className="container mx-auto font-prata text-[64px] flex justify-center">
        <span className="text-white pr-3">About</span>
        <span className="text-GRAY-600">Us</span>
      </div>

      <div className="container mx-auto bg-black bg-opacity-50 rounded-3xl w-10/12 py-10">
        <div className="flex md:px-8">
          <div className="md:w-6/12 md:pl-12 md:pr-10 md:mr-20">
            <div className="text-white text-center text-[32px] font-bold font-sans md:text-left">
              Our Company
            </div>

            <div className="pb-5 px-8 md:px-0 text-white font-light text-justify">
              <p className="pt-8 font-sans text-xl mx-auto">
                Welcome to Kriya, a furniture company established in 2023. We
                are a center of inspiration for art and the beauty of
                Indonesia&apos;s local culture. At Kriya, we present an
                exclusive collection that combines the expertise of local
                artisans with elegant modern designs.
              </p>
              <p className="pt-8 font-sans text-xl mx-auto">
                Our vision is to be a trusted source for high-quality furniture
                that embodies the essence of Indonesian artistry. We are
                committed to preserving and promoting the uniqueness of local
                culture while supporting talented artisan communities across
                Indonesia.
              </p>
            </div>
          </div>
          <div className="hidden xl:block md:flex md:w-5/12 md:pr-12 md:pt-20 xl:pt-0">
            <Image
              src={About1}
              alt="about1"
              className="xl:w-[366px] xl:h-[426px] md:w-[276px] md:h-[416px] object-cover drop-shadow-md rounded-xl"
            />
          </div>
        </div>

        {more && (
          <div className="flex md:px-8 mt-5 md:mt-24">
            <div className="hidden xl:block md:flex md:w-5/12 md:px-12 md:pt-20 xl:pt-0">
              <Image
                src={About2}
                alt="about2"
                className="xl:w-[366px] xl:h-[426px] md:w-[276px] md:h-[416px] object-cover drop-shadow-md rounded-xl"
              />
            </div>
            <div className="md:w-7/12 md:pl-12 md:pr-10">
              <div className="pb-5 px-8 md:px-0 text-white font-light text-justify">
                <p className="font-sans text-xl mx-auto">
                  Each piece of furniture we offer is a unique work of art
                  crafted with dedication and skill. By carefully selecting
                  quality materials and employing traditional techniques, we
                  create products that are not only beautiful but also durable.
                </p>
                <p className="pt-8 font-sans text-xl mx-auto">
                  Customer satisfaction is our top priority. We understand the
                  importance of creating beautiful and meaningful living spaces.
                  Therefore, we provide friendly customer service and are always
                  ready to assist and listen to your needs.
                </p>
                <p className="pt-8 font-sans text-xl mx-auto">
                  We hope that our collection will inspire and bring happiness
                  to you. Join us on this journey to preserve the beauty of art
                  and appreciate Indonesia&apos;s cultural richness.
                </p>
              </div>
            </div>
          </div>
        )}
        {more && (
          <div className="flex mr-16 md:justify-end">
          <button
            className="font-prata ml-7 md:ml-20 bg-[#C2A887] rounded-lg font-medium text-white text-sm py-1.5 px-3.5 md:px-5 md:py-4 mb-5"
            onClick={() => setMore(!more)}
          >
            Close
          </button>
          </div>
        )}


        {!more && (
          <button
            className="font-prata ml-7 md:ml-20 bg-[#C2A887] rounded-lg font-medium text-white text-sm py-1.5 px-3.5 mb-5"
            onClick={() => setMore(!more)}
          >
            Read More
          </button>
        )}
      </div>

      {!more && (
        <div className="container mx-auto bg-black bg-opacity-50 rounded-3xl my-14 w-10/12 py-10">
          <div className="flex md:px-8">
            <div className="md:w-7/12 md:pl-12 md:pr-10">
              <div className="text-white text-center text-[32px] font-bold font-sans md:text-left">
                Hand Crafting
              </div>

              <div className="pb-5 px-8 md:px-0 text-white font-light">
                <p className="pt-6 font-sans text-xl mx-auto">
                  Founded in 2022, Sumatrattan is a sustainable furniture export
                  and manufacturing company based in Indonesia with presence in
                  the global home décor market.
                </p>
                <p className="pt-8 font-sans text-xl mx-auto">
                  Our vision is to develop a socially responsible enterprise
                  that fosters the artisan spirit of Indonesians. We strive to
                  have a positive impact on the local community and the
                  environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default About;