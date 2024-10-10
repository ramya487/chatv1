import { Avatar, Box, HStack, Stack, Text, VStack } from "@chakra-ui/react";
import React from "react";

interface Props {
  name: string;
  email: string;
  handleSelect: () => void;
}

const UserListItem: React.FC<Props> = ({ name, email, handleSelect }) => {
  return (
    <HStack
      spacing={3}
      padding={3}
      rounded={6}
      _hover={{ backgroundColor: "rgb(241 245 249)", cursor: "pointer" }}
      width="100%"
      onClick={handleSelect}
    >
      <Avatar src="" size="sm" />
      <VStack align="left" spacing={1}>
        <Text fontSize="xs">{name}</Text>
        <Text fontSize="xs">{email}</Text>
      </VStack>
    </HStack>
  );
};

export default UserListItem;
