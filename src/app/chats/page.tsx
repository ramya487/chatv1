import ChatList from "@/components/Chats/ChatList";
import Navbar from "@/components/Chats/Navbar";
import React from "react";

const page = () => {
  return (
    <div className="w-full h-screen p-2 flex flex-col">
      <Navbar />
      <ChatList />
    </div>
  );
};

export default page;
