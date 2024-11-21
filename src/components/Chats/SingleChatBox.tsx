"use client";

import useChatStore from "@/store/chatStore";
import useProfileStore from "@/store/profileStore";
import chatNameLogic from "@/utils/chatNameLogic";
import { Box, IconButton, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { ViewIcon } from "@chakra-ui/icons";
import UpdateGroupChatModal from "./Modals/UpdateGroupChatModal";
import UserChatModal from "./Modals/UserChatModal";
import emailLogic from "@/utils/emailLogic";
import ChatSection from "./ChatSection";
import displayToast from "@/utils/displayToast";
import generateMessage from "@/utils/messageCheck";
import { instance as MessageInstance } from "@/axios/message";
import { Input } from "@chakra-ui/react";
import FetchChatsLoader from "./Loaders/FetchChatsLoader";
import useSocketStore from "@/store/socketStore";
import { ArrowBackIcon } from "@chakra-ui/icons";
import userChatProfileLogic from "@/utils/UserChatProfileLogic";

const SingleChatBox = () => {
  const {
    selectedChat,
    setSelectedChatMessages,
    addNewMessage,
    filterAndAddChat,
    setSelectedChat
  } = useChatStore();
  const { profile } = useProfileStore();
  const [chatName, setChatName] = useState("");

  const { socket } = useSocketStore();

  const [msgContent, setMsgContent] = useState(""); // controlled input

  const [loading, setLoading] = useState(false);
  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await MessageInstance.get(
        `/fetchmessages/${selectedChat._id}`
      );
      setSelectedChatMessages(response.data.data);
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedChat) setChatName(chatNameLogic(selectedChat, profile));
    if (selectedChat) fetchMessages();
  }, [selectedChat]);

  const updateLatestMessage = async (msgId: string, chatId: string) => {
    // need to manage loading state for this
    try {
      const response = await MessageInstance.post("/updatelatestmsg", {
        msgId,
        chatId,
      });
      const updatedChatObject = response.data.data;
      filterAndAddChat(updatedChatObject);
      socket.emit("latestMsgUpdate", updatedChatObject);
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    }
  };

  const [sending, setSending] = useState(false);
  const handleSendMessage = async (e: any) => {
    // change type
    if (e.key == "Enter") {
      try {
        setSending(true);
        const response = await MessageInstance.post("/sendmessage", {
          content: msgContent,
          chatId: selectedChat._id,
        });

        const newMsg = response.data.data;
        addNewMessage(newMsg);
        setMsgContent("");
        socket.emit("newMessage", newMsg);
        updateLatestMessage(newMsg._id, newMsg.chat._id);
      } catch (error: any) {
        displayToast(false, generateMessage(error.response));
      } finally {
        setSending(false);
      }
    }
  };

  const handleBackLogic = () =>{
    setSelectedChat(false); // todo: handle all the dependant states
  }

  const modalLogic = () => {
    if (selectedChat.isGroupChat) {
      return (
        <UpdateGroupChatModal chatName={chatName}>
          <Box padding={2}>
            <ViewIcon
              _hover={{
                color: "gray",
              }}
              boxSize={5}
              cursor="pointer"
            />
          </Box>
        </UpdateGroupChatModal>
      );
    } else {
      return (
        <UserChatModal
          name={chatNameLogic(selectedChat, profile) as string}
          email={emailLogic(selectedChat, profile) as string}
          pic={userChatProfileLogic(selectedChat, profile) as string}
        >
          <Box padding={2}>
            <ViewIcon
              _hover={{
                color: "gray",
              }}
              boxSize={5}
              cursor="pointer"
            />
          </Box>
        </UserChatModal>
      );
    }
  };

  return (
    <Box
      marginLeft={{
        md: "10px",
        lg: "10px"
      }}
      backgroundColor="white"
      flex={1}
      rounded="5px"
      display={{
        base: `${!selectedChat ? "none" : "flex"}`,
        md: "flex",
        lg: "flex",
      }}
      flexDirection="column"
      justifyContent={`${selectedChat ? "none" : "center"}`}
      alignItems={`${selectedChat ? "none" : "center"}`}
    >
      {selectedChat ? (
        <>
          <Box
            marginX="10px"
            marginTop="10px"
            paddingX="10px"
            fontSize="lg"
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Text display="flex" gap={3} alignItems="center">
              <Box
                display={{
                  base: "block",
                  md: "none",
                  lg: "none",
                }}
              >
                <IconButton
                  aria-label="Search database"
                  icon={<ArrowBackIcon boxSize={3} />}
                  size="sm"
                  rounded="lg"
                  onClick={handleBackLogic}
                />
              </Box>
              <Box textAlign="center">{chatName}</Box>
            </Text>
            <>{modalLogic()}</>
          </Box>
          {loading ? (
            <FetchChatsLoader />
          ) : (
            <>
              <ChatSection />
              <Box padding={2}>
                <Input
                  placeholder="Enter the message"
                  size="sm"
                  rounded={4}
                  onChange={(e) => setMsgContent(e.target.value)}
                  onKeyDown={handleSendMessage}
                  value={msgContent}
                  disabled={sending}
                />
              </Box>
            </>
          )}
        </>
      ) : (
        <>Select a Chat to start chatting</>
      )}
    </Box>
  );
};

export default SingleChatBox;
