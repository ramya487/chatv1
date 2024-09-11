import GroupInfoListItem from "@/components/ListItems/GroupInfoListItem";
import useChatStore from "@/store/chatStore";
import { Box, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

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
        {groupMembers.map((item: any) => <GroupInfoListItem name={item.name} email={item.email} />)}
      </Box>
    </Box>
  );
};

export default GroupInfo;
