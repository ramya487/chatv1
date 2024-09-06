import { Box, Text } from "@chakra-ui/react";
import React from "react";
import useProfileStore from "@/store/profileStore";
import chatNameLogic from "@/utils/chatNameLogic";

interface Props {
  item: any;
}

const ChatListItem: React.FC<Props> = ({ item }) => {
  const { profile } = useProfileStore();
  const chatName = chatNameLogic(item, profile);

  return (
    <Box
      display="flex"
      flexDirection="column"
      padding="10px"
      backgroundColor="#F5F5F5"
      rounded="4px"
      cursor="pointer"
      _hover={{
        backgroundColor: "#EEEDEB",
      }}
      width="100%"
    >
      <Text fontSize="sm">{chatName}</Text>
    </Box>
  );
};

export default ChatListItem;
