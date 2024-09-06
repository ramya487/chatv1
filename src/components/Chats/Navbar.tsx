"use client";

import { Box } from "@chakra-ui/react";
import React, { useEffect } from "react";
import SearchButton from "./SearchButton";
import ProfileMenu from "./ProfileMenu";
import Title from "./Title";
import useProfileStore from "@/store/profileStore";
import { instance as UserClient } from "@/axios/user";
import displayToast from "@/utils/displayToast";
import generateMessage from "@/utils/messageCheck";

interface ProfileObjectState {
  username?: string;
  email?: string;
  id?: string;
}

const Navbar = () => {
  const { profile, setProfile } = useProfileStore();

  const fetchProfile = async () => {
    try {
      const response = await UserClient.get("/profile");
      if (response) {
        const profileInfo = response.data.data;
        setProfile(profileInfo);
      }
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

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
