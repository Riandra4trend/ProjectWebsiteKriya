"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
import { toast } from "react-hot-toast";

// Asset imports
import MainImage from "@/assets/images/kursi-2-portrait.png";
import KriyaLogo from "@/assets/images/kriya-logo.svg";

export default function LoginPopup() {
  // Component states
  const [show, setShow] = useState(false);
  const [scale, setScale] = useState(0.85)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    signIn("credentials", { email, password, redirect: false }).then(
      (callback) => {
        if (callback?.error) {
          toast.error(callback.error);
        }

        if (callback?.ok && !callback?.error) {
          setShow(false);
          toast.success("Logged in successfully!");
        }
      }
    );
  };

  // If scale === 1, the popup is already shown, dont show it again
  setTimeout(() => {
    if (scale === 0.85) {
      setShow(true)
    }
  }, 1000 * 60 * 3)
  setTimeout(() => {
    if (scale === 0.85) {
      setScale(1)
    }
  }, 1000 * 60 * 3 + 100)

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
      style={{transform: `scale(${scale})`}}
      className="flex w-[600px] h-[480px] z-10 transition-transform duration-500">
        <div className="w-1/2 h-[485px] relative -translate-y-[5px]">
          <Image src={MainImage} fill={true} alt="" />
        </div>
        <div className="w-1/2 bg-BLUE-400">
          <div className="w-full flex justify-between">
            <div className="w-[33px] h-[31px] relative mt-2 ml-2.5">
              <Image src={KriyaLogo} fill={true} alt="" />
            </div>
            <button
              onClick={() => setShow(false)}
              className="w-[33px] h-[40px] border border-white text-white font-inconsolata text-3xl"
            >
              X
            </button>
          </div>

          <div className="px-6 mt-6">
            <h2 className="uppercase font-poppins text-3xl text-white font-light">
              Login To Website
            </h2>
            <p className="font-poppins font-light text-white mt-5">
              Receive Free Product Samples For Yout First Massive Order Plan
            </p>

            <form className="w-full mt-10" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-2 border-GRAY-200 w-full bg-transparent font-inter text-sm font-semibold text-GRAY-200 py-3 placeholder-GRAY-200"
                placeholder="Email Address"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-2 border-GRAY-200 w-full bg-transparent font-inter text-sm font-semibold text-GRAY-200 py-3 placeholder-GRAY-200 mt-4"
                placeholder="Password"
              />
              <button
                onClick={handleSubmit}
                className="block w-full bg-white uppercase pt-3 pb-1.5 text-center mt-4 font-semibold text-sm"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
