"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";

// Component imports
import CollectionDropdown from "./CollectionDropdown";
import MobileCollection from "./MobileCollection";

// Asset imports
import KriyaLogo from "@/assets/images/kriya-logo.svg";
import MagnifyBlack from "@/assets/icons/navbar/magnify-black.svg";
import MagnifyWhite from "@/assets/icons/navbar/magnify-white.svg";
import ShoppingBag from "@/assets/icons/navbar/shopping-bag.svg";
import Hamburger from "@/assets/icons/navbar/hamburger.svg";
import ArrowRight from "@/assets/icons/navbar/arrow-right.svg";

import MailLogo from "@/assets/icons/mail.svg";
import FacebookLogo from "@/assets/icons/facebook.svg";
import InstagramLogo from "@/assets/icons/instagram.svg";
import WhatsappLogo from "@/assets/icons/whatsapp.svg";

// Data imports
import contacts from "@/constants/contacts.json";

const navigations = [
  {
    title: "Home",
    type: "LINK",
    link: "/",
    action: null,
  },
  {
    title: "Collection",
    type: "BUTTON",
    link: "",
    action: null,
  },
  {
    title: "Services",
    type: "LINK",
    link: "/services",
    action: null,
  },
  {
    title: "Contact",
    type: "LINK",
    link: "/contact",
    action: null,
  },
  {
    title: "About Us",
    type: "LINK",
    link: "/about",
    action: null,
  },
];

export default function Navbar() {
  const [mobileShow, setMobileShow] = useState(false);
  const [query, setQuery] = useState("");
  const [showCollection, setShowCollection] = useState(false);

  const [collectionMobileFlow, setCollectionMobileFlow] = useState(0);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  navigations.forEach((nav) => (nav.action = () => setShowCollection(false)));
  navigations[1].action = () => setShowCollection(!showCollection);

  const router = useRouter();
  const { data: session } = useSession();

  const handleLogout = () => {
    signOut();
  };

  const handleEnter = () => router.push(`/collections/${query}`);

  // Close sidebar on mobile
  const closeMobileSidebar = () => {
    setMobileShow(false);
    setCollectionMobileFlow(0);
    setShowMobileSearch(false);
  };

  return (
    <div className="w-full fixed top-0 z-[90]">
      {/* Desktop Navbar */}
      <div className="w-full relative">
        <div
          style={{ display: showCollection ? "block" : "none" }}
          onClick={() => {
            setShowCollection(false);
          }}
          className="w-full h-full fixed top-0 left-0 z-20"
        />

        <div className="hidden top-0 left-0 z-[35] relative bg-BLUE-400 items-center justify-between w-full pl-[59px] pr-[31px] py-[18px] lg:flex xl:pl-[129px] xl:pr-[81px]">
          <Link href="/">
            <Image src={KriyaLogo} width={54} height={54} alt="logo" />
          </Link>

          <ul className="flex gap-10 items-center pt-1 xl:gap-20">
            {navigations.map((nav, index) =>
              nav.type === "LINK" ? (
                <Link
                  key={index}
                  href={nav.link}
                  onClick={nav.action}
                  className="font-poppins text-white hover:text-CREAM-400"
                >
                  {nav.title}
                </Link>
              ) : (
                <button
                  key={index}
                  onClick={nav.action}
                  className="font-poppins text-white hover:text-CREAM-400"
                >
                  {nav.title}
                </button>
              )
            )}
            <div>
              {session?.user.email ? (
                <div
                  className="cursor-pointer font-poppins bg-white rounded-2xl px-4 py-1 hover:bg-CREAM-400"
                  onClick={handleLogout}
                >
                  Logout
                </div>
              ) : (
                <Link href="/login">
                  <div className="font-poppins bg-white rounded-2xl px-4 py-1 hover:bg-CREAM-400">
                    Login
                  </div>
                </Link>
              )}
            </div>
          </ul>

          <div className="flex rounded-[24px] w-[219px] bg-CREAM-400 items-center px-2.5 py-1.5">
            <label
              htmlFor="navbar-search"
              className="block w-[18px] h-[19px] shrink-0 mr-2.5"
            >
              <Image src={MagnifyBlack} width={18} height={19} alt="search" />
            </label>
            <input
              className="bg-transparent outline-none w-full font-inter text-sm py-1 pl-0 border-none focus:ring-0"
              id="navbar-search"
              type="text"
              value={query}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleEnter();
                  setQuery("");
                }
              }}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div
          style={{
            transform: showCollection ? "translateY(100%)" : null,
          }}
          className="w-full absolute z-30 bottom-0 transition-transform duration-500"
        >
          <CollectionDropdown navigateAction={navigations[1].action} />
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="w-full h-[104px] relative z-[5] lg:hidden">
        {/* Sidebar */}
        <div
          style={{
            transform: mobileShow ? "translateX(0)" : "translateX(-100%)",
          }}
          className="fixed h-full z-[70] overflow-auto transition-transform top-0 left-0 w-full bg-BLUE-400 pt-5"
        >
          <div className="flex justify-between items-center pl-[38px] pr-[33px] md:px-12">
            <Link className="block" href="/" onClick={closeMobileSidebar}>
              <div className="flex items-center gap-4">
                <Image src={KriyaLogo} width={54} height={54} alt="logo" />
                <h2 className="font-poppins text-3xl text-white font-semibold">
                  Kriya
                </h2>
              </div>
            </Link>

            <button
              className="border border-white px-2 py-0.5"
              onClick={closeMobileSidebar}
            >
              <h5 className="font-inconsolata text-white text-3xl">X</h5>
            </button>
          </div>

          <div className="w-full h-[1px] bg-white mt-2.5" />

          <div className="w-full overflow-hidden flex">
            <ul
              style={{
                transform:
                  collectionMobileFlow === 0
                    ? "translateX(0)"
                    : "translateX(-100%)",
              }}
              className="w-full shrink-0 pt-10 pb-14 pl-[38px] pr-[33px] transition-transform md:px-12"
            >
              {navigations.map((nav, idx) =>
                nav.type === "LINK" ? (
                  <Link
                    key={idx}
                    href={nav.link}
                    className="flex items-center justify-between first:mt-0 mt-10 md:mt-16"
                    onClick={closeMobileSidebar}
                  >
                    <p className="text-white font-poppins font-light text-xl md:text-4xl">
                      {nav.title}
                    </p>
                    <div className="w-2.5 h-[18px] relative md:w-6 md:h-[31px]">
                      <Image src={ArrowRight} fill={true} alt="home" />
                    </div>
                  </Link>
                ) : (
                  <button
                    key={idx}
                    className="flex w-full items-center justify-between first:mt-0 mt-10 md:mt-16"
                    onClick={() => setCollectionMobileFlow(1)}
                  >
                    <p className="text-white font-poppins font-light text-xl md:text-4xl">
                      {nav.title}
                    </p>
                    <div className="w-2.5 h-[18px] relative md:w-6 md:h-[31px]">
                      <Image src={ArrowRight} fill={true} alt="home" />
                    </div>
                  </button>
                )
              )}

              <Link
                href="/register"
                className="flex items-center justify-between mt-10 md:mt-16"
                onClick={closeMobileSidebar}
              >
                <p className="text-white font-poppins font-light text-xl md:text-4xl">
                  Register
                </p>
                <div className="w-2.5 h-[18px] relative md:w-6 md:h-[31px]">
                  <Image src={ArrowRight} fill={true} alt="register" />
                </div>
              </Link>
              <Link
                href="/login"
                className="flex items-center justify-between mt-10 md:mt-16"
                onClick={closeMobileSidebar}
              >
                <p className="text-white font-poppins font-light text-xl md:text-4xl">
                  Login
                </p>
                <div className="w-2.5 h-[18px] relative md:w-6 md:h-[31px]">
                  <Image src={ArrowRight} fill={true} alt="login" />
                </div>
              </Link>
            </ul>

            <div className="w-full shrink-0">
              <MobileCollection
                flow={collectionMobileFlow}
                changeFlow={(num) => setCollectionMobileFlow(num)}
                handleClose={closeMobileSidebar}
              />
            </div>
          </div>

          <div className="w-full h-[1px] bg-white" />

          <div className="pt-7 pb-5 pl-[38px] pr-[33px] md:px-12">
            <p className="font-inter text-sm text-white">
              Email us : {contacts.email}
            </p>
            <p className="mt-2.5 font-inter text-sm text-white">
              Phone us : {contacts.phoneNumber}
            </p>

            <ul className="flex items-center mt-6 gap-2.5">
              <Link href="/contact" onClick={closeMobileSidebar}>
                <Image src={MailLogo} width={30} height={30} alt="mail" />
              </Link>
              <Image src={FacebookLogo} width={27} height={27} alt="facebook" />
              <Image
                src={InstagramLogo}
                width={32}
                height={32}
                alt="instagram"
              />
              <Image src={WhatsappLogo} width={28} height={28} alt="whatsapp" />
            </ul>
          </div>
        </div>

        <div className="absolute top-0 left-0 w-full z-[5] flex items-center pl-12 pr-[30px] py-9 bg-BLUE-400 justify-between md:pl-[60px] md:pr-[57px] md:py-8">
          <button onClick={() => setMobileShow(true)}>
            <div className="w-6 h-4 relative md:w-9 md:h-6">
              <Image src={Hamburger} fill={true} alt="menu" />
            </div>
          </button>

          <Link href="/" onClick={closeMobileSidebar}>
            <div className="flex items-center gap-1 md:gap-2">
              <div className="w-[30px] h-[30px] relative md:w-[46px] md:h-[46px]">
                <Image src={KriyaLogo} fill={true} alt="logo" />
              </div>
              <h2 className="font-poppins font-semibold text-2xl text-white md:text-[40px]">
                Kriya
              </h2>
            </div>
          </Link>

          <div className="flex items-center gap-3 md:gap-7">
            <button className="mt-0.5"
            onClick={() => setShowMobileSearch(!showMobileSearch)}
            >
              <div className="w-6 h-6 relative md:w-9 md:h-9">
                <Image src={MagnifyWhite} fill={true} alt="search" />
              </div>
            </button>

            <Link
              className="block"
              href="/collections/hanging%20lamps"
              onClick={closeMobileSidebar}
            >
              <div className="w-6 h-6 relative md:w-9 md:h-9">
                <Image src={ShoppingBag} fill={true} alt="cart" />
              </div>
            </Link>
          </div>
        </div>

        {/* Mobile Searchbar */}
        <div
          style={{
            transform: showMobileSearch ? "translateY(100%)" : null,
          }}
          className="absolute flex items-center justify-center py-4 overflow-auto transition-transform bottom-0 left-0 w-full bg-BLUE-400 border-t border-white"
        >
          <div className="flex rounded-[24px] w-[80%] bg-CREAM-400 items-center px-2.5 py-1.5">
            <label
              htmlFor="navbar-search"
              className="block w-[18px] h-[19px] shrink-0 mr-2.5"
            >
              <Image src={MagnifyBlack} width={18} height={19} alt="search" />
            </label>
            <input
              className="bg-transparent outline-none w-full font-inter text-sm py-1 pl-0 border-none focus:ring-0"
              id="navbar-search"
              type="text"
              value={query}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleEnter();
                  setQuery("");
                }
              }}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
