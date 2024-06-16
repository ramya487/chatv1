import TabComponent from "@/components/Authentication/Tab";
import { Box, Container, Text } from "@chakra-ui/react";
import React from "react";

const page = () => {
  return (
      <Container centerContent bg="slategrey" gap="20px">
        <Box
          m="40px 0 0 0"
          w="100%"
          display="flex"
          justifyContent="center"
          borderRadius="lg"
          bg="white"
          padding="10px"
        >
          <Text fontSize="lg">Chat Application</Text>
        </Box>
        <Box width="100%" borderRadius="lg" bg="white" padding="20px">
          <TabComponent />
        </Box>
      </Container>
  );
};

export default page;
