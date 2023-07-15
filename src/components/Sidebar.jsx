"use client";

import Image from "next/image";
import { useState } from "react";

// Asset imports
import MessageIcon from "@/assets/icons/sidebar/message-icon.svg";
import ChatPoint from "@/assets/icons/sidebar/chat-point.svg";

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
        style={{ display: chatOpen ? "block" : "none" }}
        onClick={() => setChatOpen(false)}
        className="w-full h-full fixed top-0 left-0 z-[60]"
      />
      <div className="fixed right-0 bottom-20 z-[70]">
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
              className="w-full bg-[#BCB5AB] h-[30px] border-none font-inter text-xs rounded-[10px]"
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

        <button
          onClick={() => setChatOpen(true)}
          className="w-10 h-10 bg-[#1E2B3C] flex items-center justify-center rounded-l-[10px]"
        >
          <div className="w-8 h-8 relative ml-3 mb-1.5">
            <Image src={MessageIcon} fill={true} alt="Message Icon" />
          </div>
        </button>
      </div>
    </>
  );
}
