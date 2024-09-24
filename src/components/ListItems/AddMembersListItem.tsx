import { Avatar, Button, HStack, Text, VStack } from "@chakra-ui/react";
import React from "react";

interface Props {
  item: any;
}

const AddMembersListItem: React.FC<Props> = ({ item }) => {
  return (
    <HStack spacing={3} padding={3} rounded={6} width="100%">
      <Avatar src="" size="sm" />
      <VStack align="left" spacing={1}>
        <Text fontSize="xs">{item.name}</Text>
        <Text fontSize="10px">Existing</Text>
      </VStack>
    </HStack>
  );
};

export default AddMembersListItem;
