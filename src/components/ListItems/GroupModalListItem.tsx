import { Avatar, Box, HStack, Stack, Text, VStack } from "@chakra-ui/react";
import React, { useEffect } from "react";
import { Tooltip } from "@chakra-ui/react";
import useMiscStore from "@/store/miscStore";
import displayToast from "@/utils/displayToast";

interface Props {
  item: any;
}

const GroupModalListItem: React.FC<Props> = ({ item }) => {


  const { selectedMembers, setSelectedMembers } = useMiscStore();

  const handleClick = () => {
    const check = selectedMembers.some(element => element._id == item._id) // returns true if condition is true for any element of the array
    if (!check){
        setSelectedMembers(item)
    }else{
        displayToast(false, "User Already Added");
    }
  };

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
