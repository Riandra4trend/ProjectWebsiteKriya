"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import About1 from "@/assets/images/about/about-1.png";

const About = () => {
  const [more, setMore] = useState(false);

  return (
    <div className="bg-[#D9D9D9] pt-5 pb-20">
      <div className="container mx-auto font-prata text-[64px] flex justify-center">
        <span className="text-white pr-3">About</span>
        <span className="text-[#BCB5AB]">Us</span>
      </div>

      <div className="container mx-auto bg-black bg-opacity-50 rounded-3xl w-10/12 py-10">
        <div className="flex md:px-8">
          <div className="md:w-7/12 md:pl-12 md:pr-10">
            <div className="text-white text-center text-[32px] font-bold font-sans md:text-left">
              Our Company
            </div>

            <div className="pb-5 px-8 md:px-0 text-white font-light">
              <p className="pt-6 font-sans text-xl mx-auto">
                Founded in 2022, Sumatrattan is a sustainable furniture export
                and manufacturing company based in Indonesia with presence in
                the global home décor market.
              </p>
              <p className="pt-8 font-sans text-xl mx-auto">
                Our vision is to develop a socially responsible enterprise that
                fosters the artisan spirit of Indonesians. We strive to have a
                positive impact on the local community and the environment.
              </p>
              <p className="pt-8 font-sans text-xl mx-auto">
                We provide personalized solutions to our buyers and partners in
                the furniture and home décor industries to help shape the most
                success of their product development goals and growth.
              </p>
              <p className="pt-8 font-sans text-xl mx-auto">
                Sumatrattan is a specialist in creating beautiful interiors
                that&apos;s good for earth and its people.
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

        <button
          className="font-prata ml-7 md:ml-20 bg-[#C2A887] rounded-lg font-medium text-sm py-1.5 px-3.5 mb-5"
          onClick={() => setMore(!more)}
        >
          {more ? "Close" : "Read More"}
        </button>
      </div>
    </div>
  );
};

export default About;

{
  /* {more && (
            <p className="pt-8 font-sans text-xl mx-auto px-8">
              Sumatrattan is a specialist in creating beautiful interiors that's
              good for earth and its people.
            </p>
          )} */
}
