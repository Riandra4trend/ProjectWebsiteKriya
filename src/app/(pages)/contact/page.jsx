import Image from "next/image";

// Asset imports
import WhatsappLogo from "@/assets/icons/contact/whatsapp-black.svg";
import MailLogo from "@/assets/icons/contact/mail-black.svg";
import FacebookLogo from "@/assets/icons/contact/facebook-black.svg";
import InstagramLogo from "@/assets/icons/contact/instagram-black.svg";

import contacts from "@/constants/contacts.json";

// Component imports
import ContactForm from "./components/ContactForm";

export default function ContactPage() {
  return (
    <main className="flex flex-col items-center py-7 px-9 bg-GRAY-200 sm:px-11 sm:py-11 lg:pt-[74px] lg:px-[70px] xl:px-[130px]">
      <h2 className="capitalize font-inter font-semibold text-xl">
        Get In Touch With Us
      </h2>
      <p className="font-inter text-sm">
        Please contact us using information below
      </p>

      <ul className="mt-14 flex flex-col gap-11 w-full sm:grid sm:grid-cols-2 sm:px-4 sm:gap-x-[17.6vw] sm:gap-y-[110px] sm:mt-[72px] md:px-8 lg:mt-[80px] lg:w-[860px] lg:mx-auto">
        <li className="flex gap-7 items-center">
          <div className="w-[50px] h-[50px] relative shrink-0">
            <Image src={WhatsappLogo} fill={true} alt="Whatsapp Logo" />
          </div>
          <p className="font-inter font-semibold text-xl min-w-fit sm:text-lg md:text-xl">
            {contacts.whatsapp}
          </p>
        </li>
        <li className="flex gap-4 items-center -ml-1">
          <div className="w-[60px] h-[60px] relative shrink-0">
            <Image src={MailLogo} fill={true} alt="Mail Logo" />
          </div>
          <p className="font-inter font-semibold text-xl ml-1 min-w-fit sm:text-lg md:text-xl">
            {contacts.email}
          </p>
        </li>
        <li className="flex gap-7 items-center -ml-0.5">
          <div className="w-[50px] h-[50px] relative shrink-0">
            <Image
              src={FacebookLogo}
              fill={true}
              alt="Facebook Logo sm:text-lg md:text-xl"
            />
          </div>
          <p className="font-inter font-semibold text-xl ml-0.5 min-w-fit sm:text-lg md:text-xl">
            {contacts.facebook}
          </p>
        </li>
        <li className="flex gap-4 items-center -ml-1.5">
          <div className="w-[60px] h-[60px] relative shrink-0">
            <Image src={InstagramLogo} fill={true} alt="Instagram Logo" />
          </div>
          <p className="font-inter font-semibold text-xl ml-1.5 min-w-fit sm:text-lg md:text-xl">
            {contacts.instagram}
          </p>
        </li>
      </ul>

      <div className="mt-[52px] gap-5 w-full flex sm:mt-[78px] lg:mt-[130px] lg:gap-[70px] xl:gap-[100px]">
        <div className="flex-1">
          <ContactForm />
        </div>
        <div className="bg-GRAY-400 flex-1 hidden sm:block"></div>
      </div>
    </main>
  );
}
