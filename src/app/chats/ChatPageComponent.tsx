"use client";

import React, { useEffect, useRef } from "react";
import ChatList from "@/components/Chats/ChatList";
import Navbar from "@/components/Chats/Navbar";
import SingleChatBox from "@/components/Chats/SingleChatBox";
import { Box } from "@chakra-ui/react";

import { io } from "socket.io-client";
import useProfileStore from "@/store/profileStore";
import useSocketStore from "@/store/socketStore";
import useChatStore from "@/store/chatStore";
var socket: any;

const ChatPageComponent = () => {
  const { setSocket } = useSocketStore();
  const { profile } = useProfileStore();
  const { selectedChat, addNewMessage, addChat, filterAndAddChat } = useChatStore();

  const selectedChatRef = useRef(selectedChat);

  useEffect(() => {
    socket = io(process.env.NEXT_PUBLIC_BACKEND_URL); // "connection" event emitted -> refer backend
    setSocket(socket);
    socket.on("messageReceived", (messageObject: any) => {
      if (selectedChatRef.current._id == messageObject.chat._id)
        addNewMessage(messageObject);
    });
    socket.on("newChat", (chatObject: any) => {
      addChat(chatObject);
    })
    socket.on("latestMsgUpdateFrnt", (updatedChatObject: any) => {
      filterAndAddChat(updatedChatObject);
    })
  }, []);

  useEffect(() => {
    selectedChatRef.current = selectedChat;
  }, [selectedChat]);

  useEffect(() => {
    socket.emit("createUserRoom", profile); // note that the profile is updated in the Navbar component
  }, [profile]);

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
