import Image from "next/image";
import Link from "next/link";

// Asset imports
import KriyaLogo from "@/assets/images/kriya-logo.svg";
import ArrowRight from "@/assets/icons/footer/arrow-right.svg";

import MailLogo from "@/assets/icons/mail.svg";
import FacebookLogo from "@/assets/icons/facebook.svg";
import InstagramLogo from "@/assets/icons/instagram.svg";
import WhatsappLogo from "@/assets/icons/whatsapp.svg";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1B2E3C] pt-7 pb-3">
      <div className="flex px-14 justify-between">
        <div className="flex gap-7">
          <div className="flex flex-col pt-[37px]">
            <div className="w-[108px] h-auto aspect-[108/112] relative">
              <Image src={KriyaLogo} fill={true} alt="logo" />
            </div>
            <h5 className="mt-1 font-prata text-xl text-white ml-7">Kriya</h5>

            <p className="font-inter text-sm mt-[52px] text-[#D9D9D9]">
              Email us: Kriyaid@gmail.com
            </p>
            <p className="font-inter text-sm mt-2.5 text-[#D9D9D9]">
              Phone us: +221029328
            </p>
          </div>

          <div>
            <h5 className="font-inter font-medium text-xl text-white">
              Subscribe
            </h5>
            <p className="mt-4 text-white font-inter text-sm">
              Enter your email to get notified about our newest updates
            </p>

            <Link
              href="/"
              className="w-[227px] rounded-[10px] bg-[#D9D9D9] py-2 px-4 flex justify-between items-center mt-7"
            >
              <p className="font-inter text-sm">Name</p>
              <div className="w-[10px] h-[18px] relative">
                <Image src={ArrowRight} fill={true} alt="arrow right" />
              </div>
            </Link>
            <Link
              href="/"
              className="w-[227px] rounded-[10px] bg-[#D9D9D9] py-2 px-4 flex justify-between items-center mt-5"
            >
              <p className="font-inter text-sm">Enter your email</p>
              <div className="w-[10px] h-[18px] relative">
                <Image src={ArrowRight} fill={true} alt="arrow right" />
              </div>
            </Link>
          </div>
        </div>

        <div className="flex gap-[55px]">
          <div>
            <h5 className="font-inter font-medium text-xl text-white">
              Our Company
            </h5>
            <div className="w-full h-[1px] bg-white mt-2" />
            <ul className="flex flex-col">
              <Link href="/" className="font-inter mt-4 text-white">
                About us
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                Our product
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                FAQ
              </Link>
            </ul>
          </div>

          <div>
            <h5 className="font-inter font-medium text-xl text-white">
              Customer Service
            </h5>
            <div className="w-full h-[1px] bg-white mt-2" />
            <ul className="flex flex-col">
              <Link href="/" className="font-inter mt-4 text-white">
                Design your own furniture
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                Payments & shipping
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                Privacy & policy
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                Quality control
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                Contact
              </Link>
            </ul>
          </div>

          <div>
            <h5 className="font-inter font-medium text-xl text-white">
              Collection
            </h5>
            <div className="w-full h-[1px] bg-white mt-2" />
            <ul className="flex flex-col">
              <Link href="/" className="font-inter mt-4 text-white">
                Woods material
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                Rattan material
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                Teak material
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                Lamp
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                Table
              </Link>
              <Link href="/" className="font-inter mt-3.5 text-white">
                Chair
              </Link>
            </ul>
          </div>
        </div>
      </div>

      <div className="w-full h-[1px] bg-white mt-3.5" />

      <div className="px-14 mt-1.5 flex items-center justify-between">
        <ul className="flex items-center gap-4">
          <Image src={MailLogo} width={30} height={30} alt="mail" />
          <Image src={FacebookLogo} width={27} height={27} alt="facebook" />
          <Image src={InstagramLogo} width={32} height={32} alt="instagram" />
          <Image src={WhatsappLogo} width={28} height={28} alt="whatsapp" />
        </ul>

        <p className="font-inter text-sm text-white">
          2023 Kriya. All rights reserved.
        </p>

        <p className="font-inter text-xl text-white font-medium">
          [Gambar license disini]
        </p>
      </div>
    </footer>
  );
}
