import { Avatar, Box, HStack, Spacer, Text, VStack } from "@chakra-ui/react";
import React, { useRef } from "react";
import { CloseIcon } from "@chakra-ui/icons";
import { IconButton } from "@chakra-ui/react";
import DeleteDialog from "../Chats/Modals/DeleteDialog";
import useChatStore from "@/store/chatStore";

interface Props {
  item: any;
}

const GroupInfoListItem: React.FC<Props> = ({ item }) => {
  const { selectedChat } = useChatStore();
  return (
    <HStack spacing={3} padding={2} rounded={6} width="100%">
      <Avatar src="" size="sm" />
      <VStack align="left" spacing={1}>
        <Text fontSize="xs">{item.name}</Text>
        <Text fontSize="xs">{item.email}</Text>
      </VStack>
      <Spacer />
      <DeleteDialog member={item.name} groupName={selectedChat.chatName} memId={item._id}>
        <IconButton
          aria-label="close button"
          size="xs"
          fontSize="10px"
          icon={<CloseIcon color="gray" />}
        />
      </DeleteDialog>
    </HStack>
  );
};

export default GroupInfoListItem;
