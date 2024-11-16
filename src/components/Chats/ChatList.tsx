"use client";

import React, { useEffect, useState } from "react";
import { Box, Button, Text } from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";
import ChatListItem from "../ListItems/ChatListItem";

import useChatStore from "@/store/chatStore";

import { instance as ChatsClient } from "@/axios/chat";
import displayToast from "@/utils/displayToast";
import generateMessage from "@/utils/messageCheck";
import ClipLoader from "react-spinners/ClipLoader";
import GroupChatModal from "./Modals/GroupChatModal";

const ChatList = () => {
  const { chats, setChats, selectedChat, setSelectedChat } = useChatStore();

  const [loading, setLoading] = useState(false);

  const fetchChats = async () => {
    try {
      setLoading(true);
      const response = await ChatsClient.get("/fetchchats");
      var chats = response.data.data;

      // to arrange the chat list according to the latest message update date/time
      chats.sort((a: any,b: any) => {
        if (!a.latestMessage) return 1;
        if (!b.latestMessage) return -1;
        const dateA:any = new Date(a.latestMessage.updatedAt);
        const dateB:any = new Date(b.latestMessage.updatedAt);
        return (dateA-dateB)<0 ? 1 : -1;
      })

      setChats(chats);
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChats();
  }, []);

  const handleClick = (chat: any) => {
    setSelectedChat(chat);
  }

  return (
    <Box
      width={{
        base: "100%",
        md: "25%",
        lg: "25%"
      }}
      backgroundColor="white"
      padding="20px"
      display={{
        base: `${!selectedChat ? "flex" : "none"}`,
        md: "flex",
        lg: "flex"
      }}
      flexDirection="column"
      rounded="5px"
    >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Text fontSize="md">My Chats</Text>
        <GroupChatModal>
          <Button
            display="flex"
            justifyContent="center"
            alignItems="center"
            gap="10px"
          >
            <Box fontSize="xs">Create Group Chat</Box>{" "}
            <AddIcon boxSize="13px" />
          </Button>
        </GroupChatModal>
      </Box>
      <Box
        display="flex"
        flexDirection="column"
        gap="10px"
        marginTop="10px"
        justifyContent="flex-start"
        alignItems="center"
        paddingRight={1}
        maxHeight="95%"
        overflowY="auto"
      >
        {loading ? (
          <Box marginTop="25px">
            <ClipLoader size="25px" color="#a0aec0" />
          </Box>
        ) : (
          chats.map((item) => <ChatListItem item={item} handleClick={() => handleClick(item)} />)
        )}
      </Box>
    </Box>
  );
};

export default ChatList;
