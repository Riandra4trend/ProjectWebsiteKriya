"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

// Asset imports
import MainImage from "@/assets/images/kursi-2-portrait.png";
import KriyaLogo from "@/assets/images/kriya-logo.svg";
import { useSession } from "next-auth/react";

export default function LoginPopup() {
  const session = useSession();

  // Component states
  const [show, setShow] = useState(false);
  const [alreadyShown, setAlreadyShown] = useState(false)
  const [scale, setScale] = useState(0.85);

  // If scale === 1, the popup is already shown, dont show it again
  setTimeout(() => {
    if (!session?.user?.email && scale === 0.85 && !alreadyShown) {
      setShow(true);
      setAlreadyShown(true)
    }
  }, 1000 * 60 * 3);
  setTimeout(() => {
    if (!session?.user?.email && scale === 0.85 && !alreadyShown) {
      setScale(1);
    }
  }, 1000 * 60 * 3 + 100);

  return (
    <div
      className="relative w-full h-screen items-center justify-center"
      style={{ display: show ? "flex" : "none" }}
    >
      <div
        onClick={() => setShow(false)}
        className="w-full h-screen bg-BLUE-400 opacity-40 absolute left-0 top-0"
      ></div>

      <div
        style={{ transform: `scale(${scale})` }}
        className="flex w-[300px] h-[280px] z-10 transition-transform duration-500 lg:w-[600px] lg:h-[480px]"
      >
        <div className="w-1/2 h-[280px] relative -translate-y-[5px] lg:h-[485px]">
          <Image src={MainImage} fill={true} alt="" />
        </div>
        <div className="w-1/2 bg-BLUE-400 flex flex-col justify-between pb-6 lg:pb-12">
          <div>
            <div className="w-full flex justify-between">
              <div className="w-[33px] h-[31px] relative mt-2 ml-2.5">
                <Image src={KriyaLogo} fill={true} alt="" />
              </div>
              <button
                onClick={() => setShow(false)}
                className="w-[33px] h-[40px] border border-white text-white font-inconsolata text-3xl hover:bg-white hover:bg-opacity-20"
              >
                X
              </button>
            </div>

            <div className="px-6 mt-6">
              <div>
                <h2 className="uppercase font-poppins text-sm text-white font-light lg:text-3xl">
                  SUBSCRIBE TO OUR WEBSITE Kriya
                </h2>
                <p className="font-poppins font-light text-white mt-5 text-[10px] lg:text-sm">
                  Receive Free Product Samples For Yout First Massive Order Plan
                </p>
              </div>
            </div>
          </div>

          <Link
            onClick={() => setShow(false)}
            href="/register"
            className="block mx-6 bg-white hover:bg-GRAY-200 uppercase pt-2 pb-1.5 text-center mt-4 font-semibold text-[10px] lg:pt-3 lg:text-sm"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
