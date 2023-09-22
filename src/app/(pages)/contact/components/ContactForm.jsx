"use client";

import { useState } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = () => null;

  return (
    <form className="w-full" onSubmit={(e) => e.preventDefault()} id="email-section">
      <h2 className="capitalize font-inter text-xl font-semibold">
        Drop Us A Line
      </h2>
      <p className="w-full font-inter mt-1">
        Whether you have questions about pricing, features, or anything else our
        time is ready to answer
      </p>

      <textarea
        className="w-full bg-GRAY-200 rounded-[10px] p-5 font-inter font-semibold text-xs mt-7 h-[220px] resize-none border-black border-2"
        placeholder="Your Message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <div className="flex mt-3 w-full gap-4">
        <input
          className="bg-GRAY-200 flex-1 w-0 border-black border-2 rounded-lg font-inter font-semibold text-xs px-3 py-4"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
          spellCheck={false}
        />
        <input
          className="bg-GRAY-200 flex-1 w-0 border-black border-2 rounded-lg font-inter font-semibold text-xs px-3 py-4"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your Email"
          spellCheck={false}
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-[10px] font-inter text-sm pt-3 pb-2 mt-7 border-black border-2 hover:bg-BLUE-400 hover:bg-opacity-10"
      >
        Submit
      </button>
    </form>
  );
}
