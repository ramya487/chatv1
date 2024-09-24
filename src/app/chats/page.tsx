import ChatList from "@/components/Chats/ChatList";
import Navbar from "@/components/Chats/Navbar";
import SingleChatBox from "@/components/Chats/SingleChatBox";
import { Box } from "@chakra-ui/react";
import React from "react";

const page = () => {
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

export default page;
