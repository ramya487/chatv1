// chakra ui component
"use client";

import displayToast from "@/utils/displayToast";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Input,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const SideDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const [user, setUser] = useState("");

  const handleSearch = async (user: string) => {
    if (!user || user == "") {
      displayToast(false, "Required User Name");
    }
  };

  return (
    <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />
        <DrawerHeader fontSize="16px">Search User</DrawerHeader>

        <DrawerBody>
          <Flex gap="10px">
            <Input
              placeholder="Enter user name"
              size="sm"
              onChange={(e) => setUser(e.target.value)}
            />
            <Button size="sm" onClick={() => handleSearch(user)}>
              Go
            </Button>
          </Flex>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default SideDrawer;
