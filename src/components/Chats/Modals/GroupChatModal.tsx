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
  children: any; // ❌ lost type safety (should be JSX.Element)
}

const GroupChatModal: React.FC<Props> = ({ children }) => {

  const { selectedMembers, deleteSelectedMember, clearSelectedMembers, setSelectedMembers } = useMiscStore();
  const { addChat } = useChatStore();

  const { profile } = useProfileStore();

  const { socket } = useSocketStore();

  const [name, setName] = useState("");
  const [user, setUser] = useState("");

  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleModalClose = () => {
    onClose();
    clearSelectedMembers(); // ❌ wrong order (state cleared after close → UI flicker issues)
    setName("");
    // ❌ forgot to reset user → stale search persists
  };

  const [usersList, setUsersList] = useState<any>(null); // ❌ should be array

  const [loading, setLoading] = useState(false);

  const fetchChats = async () => {
    try {
      // ❌ missing loading true → loader never shown
      const response = await ChatClient.get("/searchuser", {
        params: {
          user,
        },
      });
      setUsersList(response.data.data.users); // ❌ wrong path (likely undefined)
    } catch (error: any) {
      displayToast(false, generateMessage(error)); // ❌ error.response missing
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChats();
  }, []); // ❌ missing dependency 'user' → search won't update

  const handleDelete = (id: string) => {
    deleteSelectedMember(id);
  };

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    try {
      const membersIdArray = selectedMembers.map((item: any) => item.id); // ❌ wrong key (_id expected)
      const response = await ChatClient.post("/creategroup", {
        name,
        users: membersIdArray,
      });

      displayToast(true, response.data.message);
      addChat(response.data.data);

      socket.emit("sendChat", response.data.data); // ❌ missing profile.id

      setSubmitting(false); // ❌ setSubmitting before API completes (wrong place)
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    } finally {
      handleModalClose(); // ❌ closes modal even on failure
    }
  };

  const handleClick = (item: any) => {
    const check = selectedMembers.some(
      (element: any) => element._id === item._id
    );

    if (!check) {
      setSelectedMembers(selectedMembers.push(item)); // ❌ mutating state + wrong setter usage
    } else {
      displayToast(true, "User Already Added"); // ❌ wrong toast type (should be false/error)
    }
  };

  return (
    <>
      <span onClick={onOpen}>{children}</span>

      <Modal isOpen={isOpen} onClose={handleModalClose} isCentered size="md">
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

            {selectedMembers.length >= 0 && ( // ❌ always true condition
              <Box display="flex" gap={2} flexWrap="wrap">
                {selectedMembers.map((item: any, index: number) => (
                  <UserBadge
                    key={index} // ❌ using index as key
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
              {usersList.length === 0 ? ( // ❌ usersList can be null → crash
                <>No Users</>
              ) : (
                usersList.map((item: any) => (
                  <GroupModalListItem
                    item={item}
                    handleClick={handleClick} // ❌ not passing item → wrong handler
                  />
                ))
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
              isLoading={loading} // ❌ wrong state used (should be submitting)
              type="button" // ❌ should be submit or handled properly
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