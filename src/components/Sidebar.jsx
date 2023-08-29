"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Asset imports
import MessageIcon from "@/assets/icons/sidebar/message-icon.svg";
import ChatPoint from "@/assets/icons/sidebar/chat-point.svg";

import InstagramLogo from "@/assets/icons/instagram.svg";
import MailLogo from "@/assets/icons/mail.svg";
import FacebookLogo from "@/assets/icons/facebook.svg";
import WhatsappLogo from "@/assets/icons/whatsapp.svg";

import contacts from "@/constants/contacts.json";

// TODO: Add auto scroll to bottom when new message is added
export default function Sidebar() {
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

      <div className="fixed right-0 bottom-20 z-[70] flex flex-col items-end gap-3">
        <div
          style={{ transform: chatOpen ? "translateX(0)" : "translateX(100%)" }}
          className="absolute right-0 bottom-0 h-[330px] w-[248px] bg-[#E2DBDB] z-[70] transition-all duration-500 rounded-l-[10px] pl-0.5"
        >
          <ul className="h-[266px] w-full gap-3.5 flex flex-col py-3.5 px-2 overflow-y-auto overflow-x-hidden">
            {chatList.map((item, index) => (
              <li
                style={{
                  justifyContent:
                    item.type === "QUESTION" ? "flex-end" : "flex-start",
                }}
                key={index}
                className="w-full flex"
              >
                <div
                  style={{
                    flexDirection:
                      item.type === "QUESTION" ? "row" : "row-reverse",
                  }}
                  className="flex max-w-[160px] w-fit"
                >
                  <div className="bg-[#EAE8E8] rounded-b-[10px] font-inter text-xs py-1 px-2">
                    {item.message}
                  </div>
                  <div
                    style={{
                      transform:
                        item.type === "QUESTION" ? "scaleX(1)" : "scaleX(-1)",
                    }}
                    className="w-[9px] h-2.5 relative shrink-0 -mt-[1px]"
                  >
                    <Image src={ChatPoint} fill={true} alt="Chat Point" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="h-16 w-full py-5 px-3.5">
            <textarea
              className="w-full bg-GRAY-600 h-[30px] border-none font-inter text-xs rounded-[10px]"
              type="text"
              placeholder="Message"
              value={currMessage}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleEnter();
                  setCurrMessage("");
                }
              }}
              onChange={(e) => setCurrMessage(e.target.value)}
            />
          </div>
        </div>

        <ul
          style={{
            transform: contactOpen ? "translateX(0)" : "translateX(100%)",
          }}
          className="fixed right-0 bottom-20 w-[196px] h-[254px] bg-BLUE-400 transition-all duration-500 px-8 py-5 z-[70] rounded-l-[10px] flex flex-col justify-between"
          onMouseLeave={() => setContactOpen(false)}
        >
          <Link href="/contact">
            <li className="w-full flex items-center gap-4">
              <div className="w-[30px] h-[30px] relative">
                <Image src={MailLogo} fill={true} alt="Mail Logo" />
              </div>
              <p className="text-white font-inter">E-Mail</p>
            </li>
          </Link>
          <Link href={contacts.whatsapp} target="_blank">
            <li className="w-full flex items-center gap-4">
              <div className="w-[30px] h-[30px] relative">
                <Image src={WhatsappLogo} fill={true} alt="WhatsApp Logo" />
              </div>
              <p className="text-white font-inter">WhatsApp</p>
            </li>
          </Link>
          <Link href={contacts.facebook} target="_blank">
            <li className="w-full flex items-center gap-4">
              <div className="w-[30px] h-[30px] relative">
                <Image src={FacebookLogo} fill={true} alt="Facebook Logo" />
              </div>
              <p className="text-white font-inter">Facebook</p>
            </li>
          </Link>
          <Link href={contacts.instagram} target="_blank">
            <li className="w-full flex items-center gap-4">
              <div className="w-[30px] h-[30px] relative">
                <Image src={InstagramLogo} fill={true} alt="Mail Logo" />
              </div>
              <p className="text-white font-inter">Instagram</p>
            </li>
          </Link>
        </ul>

        <button
          onMouseEnter={() => setContactOpen(true)}
          className="px-2 py-2.5 rounded-l-[10px] text-white font-inter bg-BLUE-400"
        >
          <p style={{ writingMode: "vertical-lr" }} className="rotate-180">
            Contact
          </p>
        </button>

        <button
          onClick={() => setChatOpen(true)}
          className="w-10 h-10 bg-BLUE-400 flex items-center justify-center rounded-l-[10px]"
        >
          <div className="w-8 h-8 relative ml-3 mb-1.5">
            <Image src={MessageIcon} fill={true} alt="Message Icon" />
          </div>
        </button>
      </div>
    </>
  );
}
