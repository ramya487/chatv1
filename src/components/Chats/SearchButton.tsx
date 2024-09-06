"use client";

import { Search2Icon } from "@chakra-ui/icons";
import { Button, Text, Tooltip, useDisclosure } from "@chakra-ui/react";
import React from "react";
import SideDrawer from "./SideDrawer";

const SearchButton = () => {
  const { isOpen, onOpen, onClose } = useDisclosure(); // side drawer open
  return (
    <>
      <Tooltip label="Search user">
        <Button
          fontSize="12px"
          variant="ghost"
          gap="15px"
          size="sm"
          width="150px"
          onClick={onOpen}
        >
          <Search2Icon />
          <Text fontSize="sm">Search</Text>
        </Button>
      </Tooltip>
      <SideDrawer isOpen={isOpen} onClose={onClose} />
    </>
  );
};

export default SearchButton;
