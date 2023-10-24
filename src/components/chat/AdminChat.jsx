"use client";

import Image from "next/image";

import { useEffect, useState, useRef, useMemo } from "react";
import { useSession } from "next-auth/react"

import axios from "axios";
import Pusher from 'pusher-js';

// Asset imports
import KriyaLogo from "@/assets/images/kriya-logo.svg";
import ChatPoint from "@/assets/icons/sidebar/chat-point.svg";
import SendIcon from "@/assets/icons/sidebar/send-icon.png";
import ArrowRight from "@/assets/icons/navbar/arrow-right.svg";

export default function AdminChat() {
  const [bubbleList, setBubbleList] = useState([]);
  const [chatList, setChatList] = useState([]);

  const [chatId, setChatId] = useState("");
  const [currMessage, setCurrMessage] = useState("");
  const [showChat, setShowChat] = useState(false);

  const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_APP_KEY, {
    cluster: 'ap1',
  });

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/conversation");
      setChatId(res.data[0].id);
      setBubbleList(res.data);
      console.log(res.data)
    } catch (error) {
      console.log(error);
    }
  }

  function convertTime(isoString) {
    const date = new Date(isoString);

    const timeString = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });

    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = date.toLocaleDateString('en-US', options);

    const formattedDateTime = `${timeString} | ${dateString}`;
    
    return formattedDateTime;
  }

  function sortBubbleListByLastMessage(bubbleList) {
    bubbleList.sort((a, b) => {
      const dateA = new Date(a.lastMessageAt);
      const dateB = new Date(b.lastMessageAt);
  
      return dateB - dateA;
    });
  }
  
  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    var channel = pusher.subscribe(chatId);
    channel.bind('messages:new', (newMessage) => {
      setChatList((prevChatList)=> [
        ...prevChatList,
        {
          type: newMessage.messageType,
          message: newMessage.body,
        }
      ])
    })
    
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

  useEffect(() => {
    // budi@gmail.com = Email Admin
    var channel = pusher.subscribe("budi@gmail.com");
    channel.bind('conversation:update', (message) => {
      bubbleList.map((item) => {
        if (item.id === message.conversationId) {
          if (item.messages[item.messages.length - 1].id !== message.id) {
            item.lastMessageAt = message.createdAt;
            item.messages = [...item.messages, message];
          }
        }
      })
      sortBubbleListByLastMessage(bubbleList);
      console.log(bubbleList)
      setBubbleList([...bubbleList]);
    }
    )
  })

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

  // Handle 'enter' key
  const handleEnter = () => {
    if (currMessage === "") return;
    axios.post("http://localhost:3000/api/messages", {
        message: currMessage,
        conversationId: chatId,
        type: "ANSWER",
      });
  };

  return (
    <div className="bg-BLUE-400 w-full h-[611px] rounded-[10px] border-2 border-black overflow-hidden">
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
          <ul className="flex flex-col gap-2.5 mt-6 overflow-scroll">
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
                  {item.messages.length === 0 ? (
                      <p className="font-poppins text-sm font-light italic">No messages.</p>
                    ) : (
                      item.messages[item.messages.length - 1].messageType === "ANSWER" ? (
                        <p className="font-poppins text-sm font-light">
                          {item.messages[item.messages.length - 1].body}
                        </p>
                      ) : (
                        <p className="font-poppins text-sm font-bold">
                          {item.messages[item.messages.length - 1].body}
                        </p>
                      )
                    )}
                  <p className="font-poppins text-sm font-light opacity-60 mt-1">
                    {convertTime(item.lastMessageAt)}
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
