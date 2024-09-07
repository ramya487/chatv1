import { Avatar, Box, HStack, Stack, Text, VStack } from "@chakra-ui/react";
import React from "react";

interface Props {
  name: string;
  email: string;
}

const UserListItem: React.FC<Props> = ({ name, email }) => {
  return (
    <HStack spacing={3} padding={3} rounded={6} _hover={{backgroundColor: "rgb(241 245 249)", cursor: "pointer"}} width="100%">
      <Avatar src="" size="sm" />
      <VStack align="left" spacing={1}>
        <Text fontSize="xs">{name}</Text>
        <Text fontSize="xs">{email}</Text>
      </VStack>
    </HStack>
  );
};

export default UserListItem;
