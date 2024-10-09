"use client";

import React, { useEffect } from "react";
import ChatList from "@/components/Chats/ChatList";
import Navbar from "@/components/Chats/Navbar";
import SingleChatBox from "@/components/Chats/SingleChatBox";
import { Box } from "@chakra-ui/react";

import { io } from "socket.io-client";
import useProfileStore from "@/store/profileStore";
var socket;

const ChatPageComponent = () => {
  const { profile } = useProfileStore();
  useEffect(() => {
    socket = io(process.env.NEXT_PUBLIC_BACKEND_URL); // "connection" event emitted -> refer backend
    socket.emit("createUserRoom", {
      user: profile,
    });
  }, []);

  return (
    <div className="w-full h-screen p-2 flex flex-col">
      <Navbar />
      <Box display="flex" flex={1} maxHeight="90%" marginTop="10px">
        <ChatList />
        <SingleChatBox />
      </Box>
    </div>
  );
};

export default ChatPageComponent;
