import { Box, Text } from "@chakra-ui/react";
import React from "react";
import useProfileStore from "@/store/profileStore";
import chatNameLogic from "@/utils/chatNameLogic";
import senderNameLogic from "@/utils/senderNameLogic";

interface Props {
  item: any;
  handleClick: () => void;
}

const ChatListItem: React.FC<Props> = ({ item, handleClick }) => {
  const { profile } = useProfileStore();
  const chatName = chatNameLogic(item, profile);
  const senderName = senderNameLogic(item, profile);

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
      onClick={handleClick}
    >
      <Text fontSize="sm">{chatName}</Text>
      {senderName && (
        <Text fontSize="10px">
          {senderName}: {item.latestMessage.content}
        </Text>
      )}
    </Box>
  );
};

export default ChatListItem;
