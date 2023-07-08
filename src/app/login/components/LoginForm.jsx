"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    // handle submit
  };

  return (
    <form className="w-full" onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-col mt-3.5">
        <label
          htmlFor="emailAddress"
          className="font-inter uppercase font-light md:w-[180px]"
        >
          Email
        </label>
        <input
          type="email"
          id="emailAddress"
          className="w-full outline-none bg-transparent border-[2px] border-black px-2 font-inter py-1 md:text-base md:mt-0"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="flex flex-col mt-4">
        <label
          htmlFor="password"
          className="font-inter uppercase font-light md:w-[180px]"
        >
          Password
        </label>
        <input
          type="password"
          id="password"
          className="w-full outline-none bg-transparent border-[2px] border-black px-2 font-inter py-1 md:text-base md:mt-0"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="flex mt-2.5 justify-between">
        <Link
          href="/register"
          className="block capitalize text-[#505050] font-inter text-[10px] sm:text-xs md:text-sm"
        >
          Forgot Password
        </Link>

        <button
          type="submit"
          onClick={handleSubmit}
          className="uppercase text-white font-inter text-sm font-light px-3 py-2 bg-[#1B2E3C]"
        >
          Login
        </button>
      </div>
    </form>
  );
}
