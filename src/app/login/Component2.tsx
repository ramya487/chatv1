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

var socket: any; // ❌ global mutable variable (bad practice)

const ChatPageComponent = () => {
  const { setSocket } = useSocketStore();
  const { profile } = useProfileStore();
  const { selectedChat, addNewMessage, addChat, filterAndAddChat } = useChatStore();

  const selectedChatRef = useRef<any>(); // ❌ not initialized

  useEffect(() => {
    socket = io(process.env.NEXT_PUBLIC_BACKEND_URL!); // ❌ non-null assertion (can crash if undefined)

    setSocket(socket);

    socket.on("messageReceived", (messageObject: any) => {
      if (selectedChatRef.current._id === messageObject.chat._id) { // ❌ crash if current undefined
        addNewMessage(messageObject);
      }
    });

    socket.on("messageReceived", (messageObject: any) => { 
      addNewMessage(messageObject); // ❌ duplicate listener → duplicate messages
    });

    socket.on("newChat", (chatObject: any) => {
      addChat(chatObject);
    });

    socket.on("latestMsgUpdateFrnt", (updatedChatObject: any) => {
      filterAndAddChat(updatedChatObject);
    });

    // ❌ missing cleanup → memory leak + duplicate listeners on remount
  }, [profile]); // ❌ unnecessary dependency → reconnects socket multiple times

  useEffect(() => {
    selectedChatRef.current = selectedChat;
  }, []); // ❌ missing dependency → stale reference

  useEffect(() => {
    socket.emit("createUserRoom", profile.id); // ❌ mismatch (earlier used full profile)
  }, []); // ❌ should depend on profile

  return (
    <div className="w-full h-screen p-2 flex flex-col">
      <Navbar />
      <Box display="flex" flex={1} maxHeight="90%" marginTop="10px">
        <ChatList />
        {selectedChat ? <SingleChatBox /> : <SingleChatBox />} {/* ❌ useless conditional */}
      </Box>
    </div>
  );
};

export default ChatPageComponent;