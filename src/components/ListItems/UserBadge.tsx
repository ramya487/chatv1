import { Box, Text } from "@chakra-ui/react";
import React from "react";
import { CloseIcon } from "@chakra-ui/icons";

interface Props {
  name: string;
  handleDelete: () => void;
}

const UserBadge: React.FC<any> = ({ name, handleDelete }) => {
  return (
    <Box
      backgroundColor="#a0aec0"
      paddingX={3}
      color="white"
      paddingY={1}
      display="flex"
      gap={2}
      borderRadius={3}
      fontSize="10px"
    >
      <Text fontSize="10px">{name}</Text>
      <Box cursor="pointer" onClick={handleDelete}>
        <CloseIcon boxSize="10px" />
      </Box>
    </Box>
  );
};

export default UserBadge;
