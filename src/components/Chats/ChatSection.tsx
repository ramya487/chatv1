import { Box } from "@chakra-ui/react";
import React from "react";

import messages from "@/dummyData/data";
import isFirstMessage from "@/utils/isFirstMessageLogic";
import isCurrentUserLogic from "@/utils/isCurrentUserLogic";
import useProfileStore from "@/store/profileStore";
import {
  CurrentUser,
  ChatWithProfile,
  ChatWithoutProfile,
} from "./ChatMessageBoxes";

const ChatSection = () => {
  const { profile } = useProfileStore();
  return (
    <Box
      flex={1}
      backgroundColor="#f5f5f5"
      margin="10px"
      rounded="5px"
      display="flex"
      flexDirection="column"
      padding={2}
      gap={1}
      alignItems="start"
      overflowY="auto"
    >
      {messages.map((item, index) => {
        if (isCurrentUserLogic(profile, item.sender)) return <CurrentUser />;
        else if (isFirstMessage(messages[index], messages[index - 1]))
          return <ChatWithProfile />;
        else return <ChatWithoutProfile />;
      })}
    </Box>
  );
};

export default ChatSection;
