"use client";

import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import Image from "next/image";
import React from "react";

const ProfileMenu = () => {
  return (
    <Menu>
      <MenuButton as={Button} size="sm">
        <Image src="/quote.png" alt="user profile" width={25} height={25} className="rounded-full" />
      </MenuButton>
      <MenuList fontSize="xs">
        <MenuItem>Profile</MenuItem>
        <MenuItem>Logout</MenuItem>
      </MenuList>
    </Menu>
  );
};

export default ProfileMenu;
