"use client"

import { ChevronDownIcon } from "@chakra-ui/icons";
import { Avatar, Button, Menu, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import React from "react";

const ProfileMenu = () => {
  return (
    <Menu>
      <MenuButton as={Button} rightIcon={<ChevronDownIcon />} size="sm">
        <Avatar src="" size="sm" />
      </MenuButton>
      <MenuList>
        <MenuItem>My Profile</MenuItem>
        <MenuItem>Logout</MenuItem>
      </MenuList>
    </Menu>
  );
};

export default ProfileMenu;
