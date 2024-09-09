"use client";

import useChatStore from "@/store/chatStore";
import useProfileStore from "@/store/profileStore";
import chatNameLogic from "@/utils/chatNameLogic";
import { Box, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { ViewIcon } from "@chakra-ui/icons";
import UpdateGroupChatModal from "./Modals/UpdateGroupChatModal";

const SingleChatBox = () => {
  const { selectedChat } = useChatStore();
  const { profile } = useProfileStore();
  const [chatName, setChatName] = useState("");

  useEffect(() => {
    if (selectedChat) setChatName(chatNameLogic(selectedChat, profile));
  }, [selectedChat]);

  return (
    <Box
      marginLeft="10px"
      backgroundColor="white"
      flex={1}
      rounded="5px"
      display="flex"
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
            <Text> {chatName}</Text>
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
          </Box>
          <Box
            flex={1}
            backgroundColor="#f5f5f5"
            margin="10px"
            rounded="5px"
          ></Box>
        </>
      ) : (
        <>Select a Chat to start chatting</>
      )}
    </Box>
  );
};

export default SingleChatBox;
