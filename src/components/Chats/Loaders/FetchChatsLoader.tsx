import { Box } from "@chakra-ui/react";
import React from "react";
import { ClipLoader } from "react-spinners";

const FetchChatsLoader = () => {
  return (
    <Box
      margin={2}
      display="flex"
      backgroundColor="#f5f5f5"
      rounded={4}
      justifyContent="center"
      alignItems="center"
      height="100%"
    >
      <ClipLoader color="#1a202c" />
    </Box>
  );
};

export default FetchChatsLoader;
