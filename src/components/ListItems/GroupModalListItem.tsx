import { Avatar, Box, HStack, Stack, Text, VStack } from "@chakra-ui/react";
import React, { useEffect } from "react";
import { Tooltip } from "@chakra-ui/react";
import useMiscStore from "@/store/miscStore";
import displayToast from "@/utils/displayToast";

interface Props {
  item: any;
  handleClick: () => void;
}

const GroupModalListItem: React.FC<Props> = ({ item, handleClick }) => {
  
  return (
    <Tooltip
      label={item.email}
      placement="top"
      backgroundColor="#a0aec0"
      paddingX={5}
      paddingY={2}
    >
      <HStack
        spacing={3}
        padding={3}
        rounded={6}
        _hover={{ backgroundColor: "rgb(241 245 249)", cursor: "pointer" }}
        width="100%"
        onClick={handleClick}
      >
        <Avatar src="" size="sm" />
        <Text fontSize="xs">{item.name}</Text>
      </HStack>
    </Tooltip>
  );
};

export default GroupModalListItem;
