import GroupInfoListItem from "@/components/ListItems/GroupInfoListItem";
import useChatStore from "@/store/chatStore";
import { Box, Button, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { IoExitOutline } from "react-icons/io5";
import { Icon } from "@chakra-ui/react";
import ExitGroupDialog from "../Modals/ExitGroupDialog";

const GroupInfo = () => {
  const { selectedChat } = useChatStore();
  const [groupMembers, setGroupMembers] = useState([]);

  useEffect(() => {
    setGroupMembers(selectedChat.users);
  }, [selectedChat]);

  return (
    <Box display="flex" flexDirection="column">
      <Text fontSize="sm">Members</Text>
      <Box
        maxHeight="230px"
        display="flex"
        flexDirection="column"
        gap="3px"
        overflowY="auto"
        alignItems="center"
        paddingY={2}
        paddingRight={2}
      >
        {groupMembers.map((item: any) => (
          <GroupInfoListItem item={item} />
        ))}
      </Box>
      <ExitGroupDialog>
        <Button
          color="red"
          _hover={{
            backgroundColor: "#FFF5E1",
          }}
          colorScheme="none"
          rounded="none"
          marginTop={2}
          width="100%"
        >
          <Box display="flex" gap={3} alignItems="center" width="100%">
            <Icon as={IoExitOutline} />
            <Text fontSize="xs">Exit Group</Text>
          </Box>
        </Button>
      </ExitGroupDialog>
    </Box>
  );
};

export default GroupInfo;
