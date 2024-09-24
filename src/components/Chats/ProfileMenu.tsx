"use client";

import { Button, Menu, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import Image from "next/image";
import React from "react";
import UserProfileModal from "./Modals/UserProfileModal";
import useProfileStore from "@/store/profileStore";

const ProfileMenu = () => {
  const { profile } = useProfileStore();
  return (
    <Menu>
      <MenuButton as={Button} size="sm">
        <Image
          src="/quote.png" // need to change + set up config
          alt="user profile"
          width={25}
          height={25}
          className="rounded-full"
        />
      </MenuButton>
      <MenuList fontSize="xs">
        <UserProfileModal name={profile.username as string} email={profile.email as string}>
          <MenuItem>Profile</MenuItem>
        </UserProfileModal>
        <MenuItem>Logout</MenuItem>
      </MenuList>
    </Menu>
  );
};

export default ProfileMenu;
