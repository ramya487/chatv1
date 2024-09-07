// chakra ui component
"use client";

import displayToast from "@/utils/displayToast";
import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Input,
  Skeleton,
  Text
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { instance as ChatClient } from "@/axios/chat";
import generateMessage from "@/utils/messageCheck";
import UserListItem from "../ListItems/UserListItem";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const SideDrawer: React.FC<Props> = ({ isOpen, onClose }) => {
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(false);
  const [userList, setUserList] = useState([]);
  const [userListEmpty, setUserListEmpty] = useState(false);

  // sideDrawer
  const handleSideDrawerClose = () => {
    setUserList([]);
    setUserListEmpty(false);
    onClose();
  }

  const handleSearch = async (user: string) => {
    setUserListEmpty(false);
    if (!user || user == "") {
      displayToast(false, "Required User Name");
      return;
    }
    try {
      setLoading(true);
      const { data } = await ChatClient.get("/searchuser", {
        params: {
          user, // query params
        }
      });

      if (data.data.length == 0) setUserListEmpty(true);
      setUserList(data.data);
      
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    } finally {
      setLoading(false);
      setUser("");
    }
  };


  return (
    <Drawer isOpen={isOpen} placement="left" onClose={handleSideDrawerClose}>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />
        <DrawerHeader fontSize="16px">Search User</DrawerHeader>

        <DrawerBody>
          <Flex gap="10px" mb="20px">
            <Input
              placeholder="Enter user name"
              size="sm"
              onChange={(e) => setUser(e.target.value)}
              value={user}
            />
            <Button
              size="sm"
              onClick={() => handleSearch(user)}
              isLoading={loading}
            >
              Go
            </Button>
          </Flex>

          <Box>
            {loading ? (
              <div className="flex flex-col gap-2">
                <Skeleton h="50px" />
                <Skeleton h="50px" />
                <Skeleton h="50px" />
                <Skeleton h="50px" />
                <Skeleton h="50px" />
                <Skeleton h="50px" />
                <Skeleton h="50px" />
                <Skeleton h="50px" />
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {userListEmpty && <Text fontSize="xs">No Users</Text>}
                {userList &&
                  userList.map((item: any) => (
                    <UserListItem name={item.name} email={item.email} />
                  ))}
              </div>
            )}
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default SideDrawer;
