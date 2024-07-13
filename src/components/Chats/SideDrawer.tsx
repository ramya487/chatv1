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
import {instance as ChatClient} from '@/axios/chat'
import generateMessage from "@/utils/messageCheck";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const SideDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (user: string) => {
    if (!user || user == "") {
      displayToast(false, "Required User Name");
      return;
    }


    try {
      setLoading(true);
      const response = await ChatClient.get(`/searchuser/${user}`)
      // console.log(response.data);
    } catch (error:any) {
      // console.log(error.response.data);
      displayToast(false, generateMessage(error.response));
    }finally{
      setLoading(false);
      setUser("");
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
              value={user}
            />
            <Button size="sm" onClick={() => handleSearch(user)} isLoading={loading}>
              Go
            </Button>
          </Flex>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default SideDrawer;
