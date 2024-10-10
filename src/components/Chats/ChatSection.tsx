"use client";

import { Box } from "@chakra-ui/react";
import React, { useEffect, useRef } from "react";
import isFirstMessage from "@/utils/isFirstMessageLogic";
import isCurrentUserLogic from "@/utils/isCurrentUserLogic";
import useProfileStore from "@/store/profileStore";
import {
  CurrentUser,
  ChatWithProfile,
  ChatWithoutProfile,
} from "./ChatMessageBoxes";
import useChatStore from "@/store/chatStore";

const ChatSection = () => {
  const { profile } = useProfileStore();
  const { selectedChatMessages } = useChatStore();

  const bottomRef: any = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedChatMessages]);

  return (
    <Box
      flex={1}
      backgroundColor="#f5f5f5"
      margin="10px"
      rounded="5px"
      display="flex"
      flexDirection="column"
      padding={2}
      marginBottom={0}
      gap={1}
      alignItems="start"
      overflowY="auto"
    >
      {selectedChatMessages.map((item, index) => {
        if (isCurrentUserLogic(profile, item.sender))
          return <CurrentUser message={item} />;
        else if (
          isFirstMessage(
            selectedChatMessages[index],
            selectedChatMessages[index - 1]
          )
        )
          return <ChatWithProfile message={item} />;
        else return <ChatWithoutProfile message={item} />;
      })}

      <div ref={bottomRef} /> {/*empty div for scroll to bottom effect*/}
    </Box>
  );
};

export default ChatSection;
