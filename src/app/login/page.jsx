import Image from "next/image";
import Link from "next/link";

// Component imports
import LoginForm from "./components/LoginForm";

// Asset imports
import KursiImage from "@/assets/images/kursi-2.png";
import KriyaLogo from "@/assets/images/kriya-logo.svg";

export default function RegisterPage() {
  return (
    <main className="bg-[#D9D9D9] pt-3 px-8 pb-11 md:pt-6 md:pl-[50px] md:pr-[126px] md:pb-[68px] lg:pl-[80px] lg:pr-[80px] lg:pb-[150px] xl:pl-[130px] xl:pb-[200px]">
      <p className="font-inter text-lg text-[#505050]">
        <span className="text-black">Login /</span> Register
      </p>

      <h1 className="uppercase text-poppins text-2xl font-semibold mt-4 sm:text-3xl sm:mt-16 md:-ml-1 md:text-4xl">
        Login
      </h1>
      <p className="text-[#505050] mt-1 font-inter text-[10px] sm:text-sm md:mt-2 md:text-base">
        If you are already have an existing account please login
      </p>

      <div className="w-full h-[1px] bg-black mt-2" />

      <div className="flex flex-col justify-between lg:flex-row lg:pr-4 xl:pr-10">
        <div className="w-full flex-none sm:w-[62.3vw] lg:w-[36.1vw]">
          <p className="text-[#505050] font-inter mt-4 w-full sm:mt-10">
            If you don&apos;t have an account yet, you can register first and
            enjoy the benefits of joining our mailing list. As a bonus, the
            first registrants will receive a complimentary sample of our product
            with their first order.
          </p>

          <div className="w-full sm:w-[50.1vw] lg:w-[29vw] lg:max-w-[418px]">
            <LoginForm />
          </div>
        </div>

        <div className="w-full h-[1px] bg-black mt-6 sm:mt-9 lg:hidden" />

        <div className="flex w-full mt-8 flex-none sm:w-[71.9vw] sm:mt-12 lg:w-[41.6vw] lg:mt-2.5">
          <div className="w-1/2 relative z-10">
            <Image
              src={KursiImage}
              className="object-cover"
              fill={true}
              alt="kursi image"
            />
          </div>

          <div className="w-1/2 bg-[#1B2E3C] pl-2.5 pr-[18px] pb-5 pt-1.5 sm:pt-2.5 sm:pl-6 sm:pr-8 sm:pb-11">
            <div className="w-4 h-auto relative aspect-[16/19] sm:-translate-x-1/2 sm:w-8">
              <Image src={KriyaLogo} fill={true} alt="logo" />
            </div>

            <h3 className="text-white font-poppins text-sm font-light mt-3 sm:mt-5 sm:text-2xl md:text-3xl lg:text-xl xl:text-3xl">
              SUBSCRIBE TO OUR WEBSITE Kriya
            </h3>
            <p className="text-white mt-6 font-poppins text-[10px] font-light sm:mt-5 sm:text-sm md:text-base lg:text-sm xl:text-base">
              Receive Free Product Samples For Your First Massive Order Plan
            </p>

            <Link
              href="/register"
              className="block w-full bg-white uppercase pt-1 pb-1.5 text-center mt-4 font-semibold sm:mt-20 lg:mt-10 xl:mt-20"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
