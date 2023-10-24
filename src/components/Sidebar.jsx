"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
// Asset imports
import MessageIcon from "@/assets/icons/sidebar/message-icon.svg";

import InstagramLogo from "@/assets/icons/instagram.svg";
import MailLogo from "@/assets/icons/mail.svg";
import FacebookLogo from "@/assets/icons/facebook.svg";
import WhatsappLogo from "@/assets/icons/whatsapp.svg";

import contacts from "@/constants/contacts.json";
import { useSession } from "next-auth/react";

// Component imports
import UserChat from "./chat/UserChat";
import AdminChat from "./chat/AdminChat";

// TODO: Add auto scroll to bottom when new message is added
export default function Sidebar() {
  const { data: session } = useSession();
  const router = useRouter();

  const initData = [
    {
      type: "QUESTION",
      message: "What is the best way to learn React?",
    },
    {
      type: "ANSWER",
      message: "You can learn React by reading the documentation.",
    },
  ];

  const [chatOpen, setChatOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [chatList, setChatList] = useState(initData);
  const [currMessage, setCurrMessage] = useState("");

  const handleEnter = () => {
    setChatList((prev) => {
      const newChatList = [...prev, { type: "QUESTION", message: currMessage }];

      // FETCH DISINI (?)

      return newChatList;
    });
  };

  return (
    <>
      <div
        style={{ display: chatOpen || contactOpen ? "block" : "none" }}
        onClick={() => {
          setContactOpen(false);
          setChatOpen(false);
        }}
        className="w-full h-full fixed top-0 left-0 z-[60]"
      />

      <div className="fixed right-0 bottom-20 z-[100] flex flex-col items-end gap-3">
        {session?.user?.email ? (
          <div
            style={{
              transform: chatOpen ? "translateX(0)" : "translateX(100%)",
            }}
            className="absolute right-0 -bottom-10 w-[373px] h-[611px] z-[100] transition-all duration-500 rounded-l-[10px] pl-0.5 lg:bottom-0"
          >
            {session?.data?.user?.role === "USER" ? (
              <UserChat />
            ) : (
              <AdminChat />
            )}
          </div>
        ) : null}

        <ul
          style={{
            transform: contactOpen ? "translateX(0)" : "translateX(100%)",
          }}
          className="fixed right-0 bottom-20 w-[196px] h-[254px] bg-BLUE-400 transition-all duration-500 px-8 py-5 z-[70] rounded-l-[10px] flex flex-col justify-between border-2 border-black"
          onMouseLeave={() => setContactOpen(false)}
        >
          <Link
            href="https://mail.google.com/mail/u/0/?fs=1&to=kriyacompany@gmail.com&tf=cm"
            target="_blank"
          >
            <li className="w-full flex items-center gap-4 group">
              <div className="w-[30px] h-[30px] relative">
                <Image src={MailLogo} fill={true} alt="Mail Logo" />
              </div>
              <p className="text-white font-inter group-hover:text-[#1877F2]">
                E-Mail
              </p>
            </li>
          </Link>
          <Link href={contacts.whatsapp} target="_blank">
            <li className="w-full flex items-center gap-4 group">
              <div className="w-[30px] h-[30px] relative">
                <Image src={WhatsappLogo} fill={true} alt="WhatsApp Logo" />
              </div>
              <p className="text-white font-inter group-hover:text-[#25D366]">
                WhatsApp
              </p>
            </li>
          </Link>
          <Link href={contacts.facebook} target="_blank">
            <li className="w-full flex items-center gap-4 group">
              <div className="w-[30px] h-[30px] relative">
                <Image src={FacebookLogo} fill={true} alt="Facebook Logo" />
              </div>
              <p className="text-white font-inter group-hover:text-[#1877F2]">
                Facebook
              </p>
            </li>
          </Link>
          <Link href={contacts.instagram} target="_blank">
            <li className="w-full flex items-center gap-4 group">
              <div className="w-[30px] h-[30px] relative">
                <Image src={InstagramLogo} fill={true} alt="Mail Logo" />
              </div>
              <p className="text-white font-inter group-hover:text-[#5851DB]">
                Instagram
              </p>
            </li>
          </Link>
        </ul>

        <button
          onMouseEnter={() => setContactOpen(true)}
          className="px-2 py-2.5 rounded-l-[10px] text-white font-inter bg-BLUE-400 border-2 border-black"
        >
          <p style={{ writingMode: "vertical-lr" }} className="rotate-180">
            Contact
          </p>
        </button>

        {session?.user?.email ? (
          <button
            onClick={() => setChatOpen(true)}
            className="w-10 h-10 bg-BLUE-400 flex items-center justify-center rounded-l-[10px]  border-2 border-black"
          >
            <div className="w-8 h-8 relative ml-3 mb-1.5">
              <Image src={MessageIcon} fill={true} alt="Message Icon" />
            </div>
          </button>
        ) : null}
      </div>
    </>
  );
}
