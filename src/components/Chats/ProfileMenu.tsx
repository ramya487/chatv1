"use client";

import { Button, Menu, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import Image from "next/image";
import React from "react";
import UserProfileModal from "./Modals/UserProfileModal";
import useProfileStore from "@/store/profileStore";
import { instance as AuthInstance } from "@/axios/auth";
import displayToast from "@/utils/displayToast";
import generateMessage from "@/utils/messageCheck";
import { useRouter } from "next/navigation";


const ProfileMenu = () => {
  const { profile } = useProfileStore();
  const router = useRouter()
  const handleLogout = async () => {
    try {
      const response = await AuthInstance.post("/logout");
      console.log(response.data);
      router.replace("/login");
    } catch (error: any) {
      displayToast(false, generateMessage(error.reponse));
    }
  };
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
        <UserProfileModal
          name={profile.username as string}
          email={profile.email as string}
        >
          <MenuItem>Profile</MenuItem>
        </UserProfileModal>
        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </MenuList>
    </Menu>
  );
};

export default ProfileMenu;
