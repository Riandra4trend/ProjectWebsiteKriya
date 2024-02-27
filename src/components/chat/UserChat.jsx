"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";

import axios from 'axios';
import Pusher from "pusher-js";

// Asset imports
import KriyaLogo from "@/assets/images/kriya-logo.svg";
import ChatPoint from "@/assets/icons/sidebar/chat-point.svg";
import MailIcon from "@/assets/icons/sidebar/mail-icon.svg";
import SendIcon from "@/assets/icons/sidebar/send-icon.png";

export default function UserChat() {
  const [chatList, setChatList] = useState([]);
  const [chatId, setChatId] = useState("");
  const [currMessage, setCurrMessage] = useState("");
  const chatContainerRef = useRef(null);

  useEffect( () => {
    const fetchData = async () => {
      const res = await axios.get("http://localhost:3000/api/conversation");
      const data = res.data[0];
      setChatList(data.messages.map((item) => {
        return {
          type: item.messageType,
          message: item.body
        }
      }))
      setChatId(data.id)
    }
    fetchData();
  }, []);

  useEffect(() => {
    const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_APP_KEY, {
      cluster: 'ap1',
    });

    const channel = pusher.subscribe(chatId);
    channel.bind('messages:new', (newMessage) => {
      setChatList((prevChatList)=> [
        ...prevChatList,
        {
          type: newMessage.messageType,
          message: newMessage.body,
        }
      ])
    })

    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
    return() => {
      pusher.unsubscribe(chatId);
      channel.unbind('messages:new', (newMessage) => {
        setChatList((prevChatList)=> [
          ...prevChatList,
          {
            type: newMessage.messageType,
            message: newMessage.body,
          }
        ])
      })
    }
  }, [chatId])

  const handleEnter = () => {
    if (currMessage === "") return;
    axios.post("http://localhost:3000/api/messages", {
        message : currMessage,
        conversationId: chatId,
        type: "QUESTION",
      });
  };

  return (
    <div className="bg-BLUE-400 w-full h-[611px] rounded-[10px] border-2 border-black px-5">
      <div className="flex items-center gap-3 px-3 mt-4">
        <div className="w-[40px] h-[43px] relative">
          <Image src={KriyaLogo} fill={true} alt="logo" />
        </div>
        <h2 className="font-prata text-2xl text-white">Kriya</h2>
      </div>

      <ul
        ref={chatContainerRef}
        className="h-[378px] w-full gap-3.5 flex flex-col py-3.5 px-2 overflow-y-auto overflow-x-hidden bg-white mt-4 rounded-[10px]"
      >
        {chatList?.map((item, index) => (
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
                flexDirection: item.type === "QUESTION" ? "row" : "row-reverse",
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

      <div className="rounded-[10px] w-full h-[125px] pt-5 pb-3.5 px-4 bg-white mt-2.5 flex flex-col justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-[20px] h-[15px] relative">
            <Image src={MailIcon} fill={true} alt="" />
          </div>
          <p className="font-poppins font-semibold">Chat Admin</p>
        </div>

        <div className="w-full h-[42px] border rounded-[5px] flex space-between items-center border-black bg-white pr-4">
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
  );
}
