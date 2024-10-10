import { Box } from "@chakra-ui/react";
import React from "react";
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
          if (isCurrentUserLogic(profile, item.sender)) return <CurrentUser message={item} />;
          else if (
            isFirstMessage(
              selectedChatMessages[index],
              selectedChatMessages[index - 1]
            )
          )
            return <ChatWithProfile message={item} />;
          else return <ChatWithoutProfile message={item} />;
        })}
      </Box>
  );
};

export default ChatSection;
