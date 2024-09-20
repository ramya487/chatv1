"use client";

import { Box } from "@chakra-ui/react";
import Image from "next/image";

export const ChatWithoutProfile = () => {
  return (
    <Box
      paddingY={1}
      rounded={7}
      roundedTopLeft={0}
      paddingX={3}
      fontSize="xs"
      backgroundColor="white"
      marginLeft={6}
      className=""
    >
      hello
    </Box>
  );
};

export const ChatWithProfile = () => {
  return (
    <Box display="flex" gap={1} justifyContent="center" alignItems="center">
      <Image
        width={10}
        height={20}
        className="w-5 rounded-full h-5"
        src="/quote.png"
        alt="profile image"
      />
      <Box
        paddingY={1}
        rounded={7}
        roundedTopLeft={0}
        paddingX={3}
        fontSize="xs"
        backgroundColor="white"
      >
        hello
      </Box>
    </Box>
  );
};

export const CurrentUser = () => {
  return (
    <Box
      paddingY={1}
      rounded={7}
      roundedTopRight={0}
      paddingX={3}
      fontSize="xs"
      backgroundColor="#C7FFD8"
      marginLeft={6}
      alignSelf="flex-end"
    >
      hello
    </Box>
  );
};
