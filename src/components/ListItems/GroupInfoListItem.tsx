import { Avatar, Box, HStack, Spacer, Text, VStack } from "@chakra-ui/react";
import React, { useRef } from "react";
import { CloseIcon } from "@chakra-ui/icons";
import { IconButton } from "@chakra-ui/react";
import DeleteDialog from "../Chats/Modals/DeleteDialog";
import useChatStore from "@/store/chatStore";
import useProfileStore from "@/store/profileStore";
import groupMemberNameLogic from "@/utils/groupMemberNameLogic";

interface Props {
  item: any;
}

const GroupInfoListItem: React.FC<Props> = ({ item }) => {
  const { selectedChat } = useChatStore();
  const { profile } = useProfileStore();
  return (
    <HStack spacing={3} padding={2} rounded={6} width="100%">
      <Avatar src="" size="sm" />
      <VStack align="left" spacing={1}>
        <Text fontSize="xs">{groupMemberNameLogic(profile, item)}</Text>
        <Text fontSize="xs">{item.email}</Text>
      </VStack>
      <Spacer />
      <DeleteDialog
        member={item.name}
        groupName={selectedChat.chatName}
        memId={item._id}
      >
        {profile.id !== item._id ? (
          <IconButton
            aria-label="close button"
            size="xs"
            fontSize="10px"
            icon={<CloseIcon color="gray" />}
          />
        ) : (
          <></>
        )}
      </DeleteDialog>
    </HStack>
  );
};

export default GroupInfoListItem;
