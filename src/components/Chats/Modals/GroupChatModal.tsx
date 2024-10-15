"use client";

import { Box, Button, Text, useDisclosure } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { instance as ChatClient } from "@/axios/chat";

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
} from "@chakra-ui/react";

import { Input } from "@chakra-ui/react";
import displayToast from "@/utils/displayToast";
import generateMessage from "@/utils/messageCheck";
import GroupModalListItem from "@/components/ListItems/GroupModalListItem";
import UserBadge from "@/components/ListItems/UserBadge";
import useMiscStore from "@/store/miscStore";
import useChatStore from "@/store/chatStore";
import useProfileStore from "@/store/profileStore";
import useSocketStore from "@/store/socketStore";

interface Props {
  children: JSX.Element;
}

const GroupChatModal: React.FC<Props> = ({ children }) => {

  // miscStore
  const { selectedMembers, deleteSelectedMember, clearSelectedMembers, setSelectedMembers } = useMiscStore();
  const { addChat } = useChatStore();

  // profile store
  const { profile } = useProfileStore();

  // socket store
  const { socket } = useSocketStore();

  // controlled input states
  const [name, setName] = useState("");
  const [user, setUser] = useState("");

  // modal
  const { isOpen, onOpen, onClose } = useDisclosure();
  const handleModalClose = () => {
    clearSelectedMembers();
    setName("");
    setUser("");
    onClose();
  };

  const [usersList, setUsersList] = useState([]);

  const [loading, setLoading] = useState(false);
  const fetchChats = async () => {
    try {
      setLoading(true);
      const response = await ChatClient.get("/searchuser", {
        params: {
          user,
        },
      });
      setUsersList(response.data.data);
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChats();
  }, [user]);

  const handleDelete = (id: string) => {
    deleteSelectedMember(id);
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      const membersIdArray = selectedMembers.map((item) => item._id);
      const response = await ChatClient.post("/creategroup", {
        name,
        users: membersIdArray,
      });
      displayToast(true, response.data.message);
      addChat(response.data.data);
      socket.emit("sendChat", response.data.data, profile.id);
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    } finally {
      setSubmitting(false);
      handleModalClose();
    }
  };

  // handling selection of members to add
  const handleClick = (item: any) => {
    const check = selectedMembers.some(element => element._id == item._id) // returns true if condition is true for any element of the array
    if (!check){
        setSelectedMembers(item)
    }else{
        displayToast(false, "User Already Added");
    }
  };

  return (
    <>
      <span onClick={onOpen}>{children}</span>

      <Modal isOpen={isOpen} onClose={handleModalClose} isCentered={true} size="md">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader display="flex" justifyContent="center">
            <Text fontSize="md">Create Group Chat</Text>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody display="flex" flexDirection="column" gap="10px">
            <Input
              placeholder="Enter Group Name"
              size="sm"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            {selectedMembers.length > 0 && (
              <Box display="flex" gap={2} flexWrap="wrap">
                {selectedMembers.map((item) => (
                  <UserBadge
                    name={item.name}
                    handleDelete={() => handleDelete(item._id)}
                  />
                ))}
              </Box>
            )}
            <Input
              placeholder="Search User"
              size="sm"
              onChange={(e) => setUser(e.target.value)}
              value={user}
            />
            <Box
              height="230px"
              display="flex"
              flexDirection="column"
              gap="3px"
              overflowY="auto"
              alignItems="center"
              padding={2}
            >
              {usersList.length == 0 ? (
                <>No Users</>
              ) : (
                usersList.map((item: any) => <GroupModalListItem item={item} handleClick={() => handleClick(item)} />)
              )}
            </Box>
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="gray"
              mr={3}
              onClick={handleSubmit}
              size="xs"
              padding="15px"
              isLoading={submitting}
            >
              Create Chat
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default GroupChatModal;
