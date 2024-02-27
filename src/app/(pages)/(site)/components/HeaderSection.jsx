import Image from "next/image";
import Link from "next/link";

// Asset imports
import HeaderBackground from "@/assets/images/landing/header-bg.svg";
import CoinIcon from "@/assets/icons/landing/coin.svg";
import DoorLockIcon from "@/assets/icons/landing/door-lock.svg";
import ToolsIcon from "@/assets/icons/landing/tools.svg";
import TruckIcon from "@/assets/icons/landing/truck.svg";
import logo from "@/assets/icons/landing/logo.png";

export default function HeaderSection() {
  return (
    <section className="w-full pt-16 h-[700px] relative overflow-hidden px-8 md:pt-0 md:flex md:flex-col md:justify-center md:h-[1098px] md:px-11 lg:px-[130px]">
      <div className="absolute w-full top-0 left-0 h-[700px] -z-40 md:h-[1098px]">
        <Image
          className="object-cover"
          src={HeaderBackground}
          fill={true}
          alt="header background"
        />
      </div>
      
      <div className="md:pt-[100px]">
        <div className="pt-[150px] md:pt-[300px] md:ml-[120px]">
        <div className="flex flex-col md:-mt-10">
        <div className="relative flex -ml-5 flex-row gap-3 md:ml-0">
          <Image src={logo} alt="logo" className="w-[150px] h-[80px] md:w-[200px] md:h-[110px]"/>
          <h1 className="text-white text-7xl md:text-8xl font-OpenSauce font-bold -ml-[50px]">Kriya</h1>
        </div>
        <Link
          href="/collections/hanging%20lamps"
          className="mt-4 md:mt-7 ml-4 md:ml-14 w-[150px] h-[40px] bg-gradient-to-r p-1 from-[#acafb6] to-[#34434b]  hover:bg-black items-center justify-center md:w-[330px] md:h-[70px] md:flex lg:mt-6"
          >
            <div className="w-full h-full flex items-center justify-center bg-[#8A97A0] p-3 hover:bg-black">
              <p className="text-white font-inter text-2xl">Shop Now</p>
            </div>
        </Link>
      </div>
      </div>
        <div className="w-full hidden mt-7 justify-center items-center  lg:flex">
          <div className="flex mt-[100px] w-[71.3vw] min-w-[880px]">
            <Link className="block flex-auto" href="/services/quality-control">
              <div className="w-full h-full flex flex-col items-center pt-3 bg-[#8F8F8F] bg-opacity-50 group relative px-4 pb-6">
                <div className="absolute w-full h-full bg-white top-0 opacity-0 group-hover:opacity-20" />

                <div className="w-[5.5vw] h-auto aspect-[80/115] relative">
                  <Image src={DoorLockIcon} fill={true} alt="" />
                </div>
                <h3 className="mt-6 text-white text-center text-2xl font-inter">
                  Quality Control
                </h3>
                <p className="mt-5 text-white text-center text-sm font-inter">
                  Quality Control (QC) plays a vital role in ensuring that
                  products or services meet the desired standards.
                </p>
              </div>
            </Link>

            <Link className="block flex-auto" href="/services/own-design">
              <div className="w-full h-full flex flex-col items-center pt-5 bg-GRAY-600 bg-opacity-50 group relative px-4 pb-6 pointer">
                <div className="absolute w-full h-full bg-white top-0 opacity-0 group-hover:opacity-20" />

                <div className="w-[7.9vw] h-auto aspect-[114/115] relative">
                  <Image src={ToolsIcon} fill={true} alt="" />
                </div>
                <h3 className="mt-4 text-white text-center text-2xl font-inter">
                  Desain Your Own Furniture
                </h3>
                <p className="mt-3.5 text-white text-sm text-center font-inter">
                  we take pride in giving you the freedom to determine your own design. We believe that every customer has a unique vision for their space.
                </p>
              </div>
            </Link>

            <Link className="block flex-auto" href="/services/shipping">
              <div className="w-full h-full flex flex-col items-center pt-5 bg-[#8F8F8F] bg-opacity-50 group relative px-4 pb-6">
                <div className="absolute w-full h-full bg-white top-0 opacity-0 group-hover:opacity-20" />

                <div className="w-[11vw] h-auto aspect-[159/113] relative">
                  <Image src={TruckIcon} fill={true} alt="" />
                </div>
                <h3 className="mt-3 text-white text-center text-2xl font-inter">
                  Payments & Shipping
                </h3>
                <p className="mt-4 text-white text-sm text-center font-inter">
                We are ready to provide the best shipping services for you if you don't have your own shipping options.
                </p>
              </div>
            </Link>

            <Link className="block flex-auto" href="/services/best-pricing">
              <div className="w-full h-full flex flex-col items-center pt-5 bg-GRAY-600 bg-opacity-50 group relative px-4 pb-6">
                <div className="absolute w-full h-full bg-white top-0 opacity-0 group-hover:opacity-20" />

                <div className="w-[8.1vw] h-auto aspect-square relative">
                  <Image src={CoinIcon} fill={true} alt="" />
                </div>
                <h3 className="mt-6 text-white text-center text-2xl font-inter">
                  Best Pricing
                </h3>
                <p className="mt-2 text-white text-sm text-center font-inter">
                Due to our extensive network of suppliers, when we receive a custom order, we have the capability to solicit quotations from several suppliers.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
