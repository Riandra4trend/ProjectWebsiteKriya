import Image from "next/image";
import Link from "next/link";

// Asset imports
import KriyaLogo from "@/assets/images/kriya-logo.svg";
import ArrowRight from "@/assets/icons/footer/arrow-right.svg";

import MailLogo from "@/assets/icons/mail.svg";
import FacebookLogo from "@/assets/icons/facebook.svg";
import InstagramLogo from "@/assets/icons/instagram.svg";
import WhatsappLogo from "@/assets/icons/whatsapp.svg";

import Cert1 from "@/assets/images/footer/cert_1.png";
import Cert2 from "@/assets/images/footer/cert_2.jpg";
import Cert3 from "@/assets/images/footer/cert_3.png";
import Cert4 from "@/assets/images/footer/cert_4.png";

// Data imports
import contacts from "@/constants/contacts.json";
import services from "@/constants/services.json";

//! Tablet still unresponsive
export default function Footer() {
  return (
    <footer className="w-full bg-BLUE-400 pt-3 pb-2.5 lg:pb-3 lg:pt-7">
      <div className="flex px-[30px] justify-between flex-col lg:flex-row lg:px-14">
        <div className="flex gap-7">
          <div className="flex flex-row gap-3.5 items-start lg:pt-[37px] lg:gap-0 lg:flex-col">
            <div className="w-[54px] h-auto aspect-[108/112] relative lg:w-[108px]">
              <Image src={KriyaLogo} fill={true} alt="logo" />
            </div>

            <div>
              <h5 className="mt-1 font-prata text-xl text-white lg:ml-7">
                Kriya
              </h5>

              <pre className="font-inter mt-2 text-sm text-GRAY-200 lg:mt-[52px]">
                {"Email us".padEnd(10)}: {contacts.email}
              </pre>
              <pre className="font-inter text-sm mt-2.5 text-GRAY-200">
                {"Phone us".padEnd(9)}: {contacts.phoneNumber}
              </pre>
            </div>
          </div>

          <div className="hidden lg:block">
            <h5 className="font-inter font-medium text-xl text-white">
              Subscribe
            </h5>
            <p className="mt-4 text-white font-inter text-sm">
              Enter your email to get notified about our newest updates
            </p>

            <Link
              href="/contact"
              className="w-[227px] rounded-[10px] bg-GRAY-200 hover:bg-GRAY-600 py-2 px-4 flex justify-between items-center mt-7"
            >
              <p className="font-inter text-sm">Name</p>
              <div className="w-[10px] h-[18px] relative">
                <Image src={ArrowRight} fill={true} alt="arrow right" />
              </div>
            </Link>
            <Link
              href="https://mail.google.com/mail/u/0/?fs=1&to=kriyacompany@gmail.com&tf=cm"
              className="w-[227px] rounded-[10px] bg-GRAY-200 hover:bg-GRAY-600 py-2 px-4 flex justify-between items-center mt-5"
              target="_blank"
            >
              <p className="font-inter text-sm">Enter your email</p>
              <div className="w-[10px] h-[18px] relative">
                <Image src={ArrowRight} fill={true} alt="arrow right" />
              </div>
            </Link>
          </div>
        </div>

        <div className="flex gap-7 flex-col mt-7 lg:flex-row lg:mt-0 lg:gap-[55px]">
          <div>
            <h5 className="font-inter font-medium text-xl text-white">
              Our Company
            </h5>
            <div className="w-full h-[1px] bg-white mt-2" />
            <ul className="flex flex-col">
              <Link
                href="/about"
                className="font-inter mt-4 text-white hover:text-CREAM-400"
              >
                About us
              </Link>
              <Link
                href="/collections/hanging%20lamps"
                className="font-inter mt-3.5 text-white hover:text-CREAM-400"
              >
                Our product
              </Link>
              <Link
                href="/contact"
                className="font-inter mt-3.5 text-white hover:text-CREAM-400"
              >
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
              {services.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.link}
                  className="font-inter mt-4 text-white hover:text-CREAM-400"
                >
                  {item.title}
                </Link>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-inter font-medium text-xl text-white">
              Collection
            </h5>
            <div className="w-full h-[1px] bg-white mt-2" />
            <ul className="flex flex-col">
              <Link
                href="/collections/hanging%20lamps"
                className="font-inter mt-4 text-white hover:text-CREAM-400"
              >
                Lamp
              </Link>
              <Link
                href="/collections/coffee%20and%20side%20tables"
                className="font-inter mt-3.5 text-white hover:text-CREAM-400"
              >
                Table & Bed
              </Link>
              <Link
                href="/collections/dining%20chairs"
                className="font-inter mt-3.5 text-white hover:text-CREAM-400"
              >
                Chair
              </Link>
              <Link
                href="/collections/accessories"
                className="font-inter mt-3.5 text-white hover:text-CREAM-400"
              >
                Accessories
              </Link>
            </ul>
          </div>

          <div className="lg:hidden">
            <h5 className="font-inter font-medium text-xl text-white">
              Subscribe
            </h5>
            <p className="mt-4 text-white font-inter text-sm">
              Enter your email to get notified about our newest updates
            </p>

            <Link
              href="https://mail.google.com/mail/u/0/?fs=1&to=kriyacompany@gmail.com&tf=cm"
              className="w-[227px] rounded-[10px] bg-GRAY-200 py-2 px-4 flex justify-between items-center mt-[18px] lg:mt-7"
              target="_blank"
            >
              <p className="font-inter text-sm">Name</p>
              <div className="w-[10px] h-[18px] relative">
                <Image src={ArrowRight} fill={true} alt="arrow right" />
              </div>
            </Link>
            <Link
              href="/contact"
              className="w-[227px] rounded-[10px] bg-GRAY-200 py-2 px-4 flex justify-between items-center mt-3.5 lg:mt-5"
            >
              <p className="font-inter text-sm">Enter your email</p>
              <div className="w-[10px] h-[18px] relative">
                <Image src={ArrowRight} fill={true} alt="arrow right" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full h-[1px] bg-white mt-7 lg:mt-3.5" />

      <div className="px-[30px] mt-1.5 flex justify-between flex-col items-start lg:px-14 lg:flex-row lg:items-center">
        <ul className="flex items-center gap-4">
          <Link
            href="https://mail.google.com/mail/u/0/?fs=1&to=kriyacompany@gmail.com&tf=cm"
            target="_blank"
          >
            <Image src={MailLogo} width={30} height={30} alt="mail" />
          </Link>
          <Link href={contacts.facebook} target="_blank">
            <Image src={FacebookLogo} width={27} height={27} alt="facebook" />
          </Link>
          <Link href={contacts.instagram} target="_blank">
            <Image src={InstagramLogo} width={32} height={32} alt="instagram" />
          </Link>
          <Link href={contacts.whatsapp} target="_blank">
            <Image src={WhatsappLogo} width={28} height={28} alt="whatsapp" />
          </Link>
        </ul>

        <p className="font-inter text-sm text-white order-3 w-full mt-4 text-center lg:mt-0 lg:w-fit lg:order-2">
          2023 Kriya. All rights reserved.
        </p>

        <Link href="/certificates" className="lg:order-3">
          <div className="flex items-center gap-2 mt-4 lg:gap-2 lg:mt-0">
            <div className="relative w-[26px] h-auto aspect-square z-10 overflow-hidden rounded-md lg:w-[36px]">
              <Image src={Cert1} fill={true} alt="certificate" />
            </div>
            <div className="relative w-[26px] h-auto aspect-square z-10 overflow-hidden rounded-md lg:w-[36px]">
              <Image src={Cert2} fill={true} alt="certificate" />
            </div>
            <div className="relative w-[26px] h-auto aspect-square z-10 overflow-hidden rounded-md lg:w-[36px]">
              <Image src={Cert3} fill={true} alt="certificate" />
            </div>
            <div className="relative w-[26px] h-auto aspect-square z-10 overflow-hidden rounded-md lg:w-[36px]">
              <Image src={Cert4} fill={true} alt="certificate" />
            </div>
          </div>
        </Link>
      </div>
    </footer>
  );
}
