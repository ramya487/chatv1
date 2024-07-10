"use client";

import { Box } from "@chakra-ui/react";
import React from "react";
import SearchButton from "./SearchButton";
import ProfileMenu from "./ProfileMenu";
import Title from "./Title";

const Navbar = () => {
  return (
    <Box
      bg="white"
      padding="10px"
      justifyContent="space-between"
      alignItems="center"
      display="flex"
      borderRadius="5px"
    >
      <SearchButton />
      <Title />
      <ProfileMenu />
    </Box>
  );
};

export default Navbar;
