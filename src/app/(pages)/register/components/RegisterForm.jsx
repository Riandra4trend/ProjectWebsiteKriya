"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "react-hot-toast";
import axios from "axios"

export default function RegisterForm() {
  // Component states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [fax, setFax] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const [companyName, setCompanyName] = useState("");
  const [abn, setAbn] = useState("");
  const [agreement, setAgreement] = useState(false);

  const session  = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session?.status === "authenticated") {
      router.push("/");
    }
  })

  const handleSubmit = async (e) => {
    e.preventDefault();

    // if (!fullName || !email || !phone || !fax || !password || !companyName || !abn) return toast.error('Please fill out all the field')
    
    if (!agreement) return toast.error('Please agree to the terms and conditions!')
    
    axios.post('/api/auth/register', {
      fullName,
      email,
      phone,
      fax,
      password,
      companyName,
      abn,})
    .then(() => toast.success('User has been registered!') && router.push('/login'))
    .catch((error) => 
    {
      toast.error(error.response.data)
    })
  }

  return (
    <form className="w-full" onSubmit={handleSubmit}>
      <h3 className="capitalize font-inter font-light mt-3  md:text-lg md:mt-4">
        Your personal & contact details
      </h3>
      <div className="w-full h-[1px] bg-black mt-1.5" />
      <div className="flex flex-col mt-5 md:items-center md:mt-8 md:flex-row md:gap-7">
        <label
          htmlFor="fullName"
          className="font-inter text-xs font-light md:w-[180px] md:text-right md:text-base md:text-DARK-400"
        >
          Full Name
        </label>
        <input
          type="text"
          id="fullName"
          className="w-[255px] outline-none bg-transparent border-[2px] border-black px-2 font-inter py-1 text-xs mt-1 md:text-base md:mt-0"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
      </div>
      <div className="flex flex-col mt-3.5 md:items-center md:mt-6 md:flex-row md:gap-7">
        <label
          htmlFor="emailAddress"
          className="font-inter text-xs font-light md:w-[180px] md:text-right md:text-base md:text-DARK-400"
        >
          Email Address
        </label>
        <input
          type="email"
          id="emailAddress"
          className="w-[255px] outline-none bg-transparent border-[2px] border-black px-2 font-inter py-1 text-xs mt-1 md:text-base md:mt-0"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="flex flex-col mt-3.5 md:items-center md:mt-6 md:flex-row md:gap-7">
        <label
          htmlFor="phoneNumber"
          className="font-inter text-xs font-light md:w-[180px] md:text-right md:text-base md:text-DARK-400"
        >
          Telephone Number
        </label>
        <input
          type="tel"
          id="phoneNumber"
          className="w-[255px] outline-none bg-transparent border-[2px] border-black px-2 font-inter py-1 text-xs mt-1 md:text-base md:mt-0"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
      <div className="flex flex-col mt-3.5 md:items-center md:mt-6 md:flex-row md:gap-7">
        <label
          htmlFor="faxNumber"
          className="font-inter text-xs font-light md:w-[180px] md:text-right md:text-base md:text-DARK-400"
        >
          Fax Number
        </label>
        <input
          type="tel"
          id="faxNumber"
          className="w-[255px] outline-none bg-transparent border-[2px] border-black px-2 font-inter py-1 text-xs mt-1 md:text-base md:mt-0"
          value={fax}
          onChange={(e) => setFax(e.target.value)}
        />
      </div>
      <div className="flex flex-col mt-3.5 md:items-center md:mt-6 md:flex-row md:gap-7">
        <label
          htmlFor="password"
          className="font-inter text-xs font-light md:w-[180px] md:text-right md:text-base md:text-DARK-400"
        >
          Your Password
        </label>
        <input
          type="password"
          id="password"
          className="w-[255px] outline-none bg-transparent border-[2px] border-black px-2 font-inter py-1 text-xs mt-1 md:text-base md:mt-0"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className="flex flex-col mt-3.5 md:items-center md:mt-6 md:flex-row md:gap-7">
        <label
          htmlFor="confirmPassword"
          className="font-inter text-xs font-light md:w-[180px] md:text-right md:text-base md:text-DARK-400"
        >
          Password Confirmation
        </label>
        <input
          type="password"
          id="confirmPassword"
          className="w-[255px] outline-none bg-transparent border-[2px] border-black px-2 font-inter py-1 text-xs mt-1 md:text-base md:mt-0"
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
        />
      </div>

      <h3 className="capitalize font-inter font-light mt-5  md:text-lg md:mt-8">
        Your company details
      </h3>
      <div className="w-full h-[1px] bg-black mt-1.5" />
      <div className="flex flex-col mt-5 md:items-center md:mt-8 md:flex-row md:gap-7">
        <label
          htmlFor="companyName"
          className="font-inter text-xs font-light md:w-[180px] md:text-right md:text-base md:text-DARK-400"
        >
          Company Name
        </label>
        <input
          type="text"
          id="companyName"
          className="w-[255px] outline-none bg-transparent border-[2px] border-black px-2 font-inter py-1 text-xs mt-1 md:text-base md:mt-0"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />
      </div>
      <div className="flex flex-col mt-3.5 md:items-center md:mt-6 md:flex-row md:gap-7">
        <label
          htmlFor="abn"
          className="font-inter text-xs font-light md:w-[180px] md:text-right md:text-base md:text-DARK-400"
        >
          ABN
        </label>
        <input
          type="text"
          id="abn"
          className="w-[255px] outline-none bg-transparent border-[2px] border-black px-2 font-inter py-1 text-xs mt-1 md:text-base md:mt-0"
          value={abn}
          onChange={(e) => setAbn(e.target.value)}
        />
      </div>

      <div className="flex items-center mt-4 md:pl-[208px] md:mt-12 lg:mt-[86px] lg:pl-[120px]">
        <input
          type="checkbox"
          className="w-3 h-3 outline-none bg-transparent border border-black focus:ring-0"
          id="agreement"
          checked={agreement}
          onChange={() => setAgreement(!agreement)}
        />
        <label
          htmlFor="agreement"
          className="ml-1 text-[10px] font-inter font-light md:ml-3 md:text-base"
        >
          I agree to the Terms and Conditions
        </label>
      </div>

      <button
        className="bg-BLUE-400 flex items-center p-2 font-inter text-sm font-light mt-4 text-white uppercase md:p-2.5 md:ml-[208px] md:text-2xl lg:ml-[120px] lg:mt-7"
      >
        Register
      </button>
    </form>
  );
}
