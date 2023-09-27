"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";

// Asset imports
import KriyaLogo from "@/assets/images/kriya-logo.svg";
import ChatPoint from "@/assets/icons/sidebar/chat-point.svg";
import SendIcon from "@/assets/icons/sidebar/send-icon.png";
import ArrowRight from "@/assets/icons/navbar/arrow-right.svg";

export default function UserChat() {
  const [bubbleList, setBubbleList] = useState([]);
  
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/conversation");
      setBubbleList(res.data);
      console.log(bubbleList)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData();
    console.log(bubbleList)
  }, []);

  const initChat = [
    {
      type: "QUESTION",
      message: "What is the best way to learn React?",
    },
    {
      type: "ANSWER",
      message: "You can learn React by reading the documentation.",
    },
  ];

  const chat = []

  const [chatList, setChatList] = useState([]);

  const [chatId, setChatId] = useState("");
  const [currMessage, setCurrMessage] = useState("");
  const [showChat, setShowChat] = useState(false);

  // Handle 'enter' key
  const handleEnter = () => {
    setChatList((prev) => {
      const newChatList = [...prev, { type: "ANSWER", message: currMessage }];

      axios.post("http://localhost:3000/api/messages", {
        message: currMessage,
        conversationId: chatId,
        type: "ANSWER",
      });

      console.log(chatId);

      return newChatList;
    });
  };

  // Handle show message
  const handleShowMessage = (idx) => {
    setShowChat(true);
    setChatId(bubbleList[idx].id);
    setChatList(bubbleList[idx].messages.map((item) => {
      return {
        type: item.messageType,
        message: item.body
      }
    }))
  };

  return (
    <div className="bg-BLUE-400 w-full h-[611px] rounded-[10px] border-2 border-black">
      <div className="flex items-center gap-3 px-8 mt-4">
        <div className="w-[40px] h-[43px] relative">
          <Image src={KriyaLogo} fill={true} alt="logo" />
        </div>
        <h2 className="font-prata text-2xl text-white">Kriya</h2>
      </div>

      <div className="w-full overflow-hidden flex">
        {/* Bubbles */}
        <div
          style={{
            transform: showChat ? "translateX(-100%)" : "translateX(0)",
          }}
          className="w-full px-5 shrink-0 transition-all duration-500"
        >
          <ul className="flex flex-col gap-2.5 mt-6 overflow-hidden">
            {bubbleList?.map((item, idx) => (
              <button
                key={idx}
                className="w-full h-[92px] text-left bg-white rounded-[10px] flex items-center gap-6 px-5"
                onClick={() => handleShowMessage(idx)}
              >
                <div className="bg-GRAY-200 rounded-full flex items-center justify-center w-[50px] h-[50px]">
                  <p className="font-poppins font-semibold uppercase">
                    {item.users[1].fullName.charAt(0)}
                  </p>
                </div>

                <div className="flex-auto">
                  <p className="font-poppins text-sm font-light">
                    {item.users[1].fullName}
                  </p>
                  <p className="font-poppins text-sm font-light opacity-60 mt-1">
                    
                  </p>
                </div>
              </button>
            ))}
          </ul>
        </div>

        {/* Chats */}
        <div
          style={{
            transform: showChat ? "translateX(-100%)" : "translateX(0)",
          }}
          className="w-full px-5 shrink-0 transition-all duration-500"
        >
          <button
            className="flex items-center gap-2 mt-6"
            onClick={() => setShowChat(false)}
          >
            <div className="w-[6px] h-[14px] relative rotate-180">
              <Image src={ArrowRight} fill={true} alt="" />
            </div>
            <p className="text-white font-poppins font-light text-sm">Back</p>
          </button>

          <ul className="h-[408px] w-full gap-3.5 flex flex-col py-3.5 px-2 overflow-y-auto overflow-x-hidden bg-white mt-4 rounded-[10px]">
            {chatList?.map((item, index) => (
              <li
                style={{
                  justifyContent:
                    item.type === "ANSWER" ? "flex-end" : "flex-start",
                }}
                key={index}
                className="w-full flex"
              >
                <div
                  style={{
                    flexDirection:
                      item.type === "ANSWER" ? "row" : "row-reverse",
                  }}
                  className="flex max-w-[160px] w-fit"
                >
                  <div className="bg-[#EAE8E8] rounded-b-[10px] font-inter text-xs py-1 px-2">
                    {item.message}
                  </div>
                  <div
                    style={{
                      transform:
                        item.type === "ANSWER" ? "scaleX(1)" : "scaleX(-1)",
                    }}
                    className="w-[9px] h-2.5 relative shrink-0 -mt-[1px]"
                  >
                    <Image src={ChatPoint} fill={true} alt="Chat Point" />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-[10px] w-full h-[45px] bg-white mt-2.5 flex items-center">
            <div className="w-full h-[42px] border rounded-[5px] flex space-between items-center border-none bg-white pr-4">
              <input
                className="text-xs font-inter border-none flex-auto focus:ring-0"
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

              <button
                onClick={() => {
                  handleEnter();
                  setCurrMessage("");
                }}
              >
                <div className="w-[26px] h-[38px] relative">
                  <Image src={SendIcon} fill={true} alt="" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
