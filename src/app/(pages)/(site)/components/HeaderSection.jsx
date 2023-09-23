import Image from "next/image";
import Link from "next/link";

// Asset imports
import HeaderBackground from "@/assets/images/landing/header-bg.png";
import CoinIcon from "@/assets/icons/landing/coin.svg";
import DoorLockIcon from "@/assets/icons/landing/door-lock.svg";
import ToolsIcon from "@/assets/icons/landing/tools.svg";
import TruckIcon from "@/assets/icons/landing/truck.svg";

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

      <div>
        <div className="relative">
          <h1 className="font-prata font-bold tracking-[1px] text-white text-4xl drop-shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]">
            Welcome
          </h1>
          <h1 className="font-prata font-bold tracking-[1px] absolute top-1 left-[1px] text-4xl -z-10 hidden lg:block">
            Welcome
          </h1>
        </div>

        <div className="relative mt-6 lg:mt-4">
          <p className="text-white font-inter">
            Preserving heritage, only serve the best.
          </p>
          {/* <p className="absolute top-1 left-[1px] -z-10 font-inter hidden lg:block">
            Preserving heritage, only serve the best.
          </p> */}
        </div>

        <Link
          href="/collections/hanging%20lamps"
          className="mt-7 bg-black hover:bg-[#333] rounded-[10px] px-5 py-3 hidden w-fit md:block lg:mt-6"
        >
          <p className="text-white font-inter text-sm">Shop Now</p>
        </Link>

        <div className="mt-4 rounded-[20px] bg-[rgba(0,0,0,0.35)] p-4 w-full md:text-justify md:mt-[105px] md:py-6 md:px-7 lg:w-[68.8vw] lg:mt-11">
          <p className="text-white font-inconsolata text-xl font-light backdrop-blur-[2px] hidden md:block lg:text-2xl">
            Welcome to Kriya, the epitome of inspiration for the exquisite
            beauty of Indonesia&apos;s rich local culture. Immerse yourself in
            our awe-inspiring collection of meticulously crafted furniture,
            where the artistry of kriya seamlessly intertwines with contemporary
            elegance. Experience the transformative power of our exquisite
            pieces that not only adorn but elevate your living spaces, while
            simultaneously championing the talented local artisans who bring
            them to life.
          </p>
          <p className="text-white font-inconsolata text-2xl font-light backdrop-blur-[2px] md:hidden">
            Welcome to Kriya, the epitome of inspiration for the exquisite
            beauty of Indonesia&apos;s rich local culture.
          </p>
        </div>

        <Link
          href="/"
          className="mt-4 bg-black rounded-[10px] block px-5 py-3 w-fit md:hidden"
        >
          <p className="text-white font-inter text-sm">Shop Now</p>
        </Link>

        <div className="w-full hidden justify-center lg:flex">
          <div className="flex mt-[85px] w-[71.3vw] min-w-[880px]">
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
                  Quality Control (QC) plays a vital role in ensuring that
                  products or services meet the desired standards.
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
                  Quality Control (QC) plays a vital role in ensuring that
                  products or services meet the desired standards.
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
                  Quality Control (QC) plays a vital role in ensuring that
                  products or services meet the desired standards.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
