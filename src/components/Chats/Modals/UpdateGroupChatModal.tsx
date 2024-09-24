import React, { useEffect, useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Button,
  Box,
  Input,
  FormControl,
  FormErrorMessage,
} from "@chakra-ui/react";
import UpdateGroupTab from "../Tab_Contents/UpdateGroupTab";

import { MdModeEdit } from "react-icons/md";
import { IconButton } from "@chakra-ui/react";
import { CheckIcon } from "@chakra-ui/icons";
import useChatStore from "@/store/chatStore";

import { instance as ChatInstance } from "@/axios/chat";
import displayToast from "@/utils/displayToast";
import generateMessage from "@/utils/messageCheck";
import useMiscStore from "@/store/miscStore";

interface Props {
  children: JSX.Element;
  chatName: string;
}

const UpdateGroupChatModal: React.FC<Props> = ({ children, chatName }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [rename, setRename] = useState(false); // boolean
  const [groupName, setGroupName] = useState(""); // string

  // miscStore
  const { clearNewMembers } = useMiscStore();

  const handleModalClose = () => {
    setRename(false);
    setGroupName(chatName);
    clearNewMembers();
    onClose();
  };

  // chatStore
  const { selectedChat, setSelectedChat, updateChats } = useChatStore();

  useEffect(() => {
    setGroupName(chatName);
  }, [chatName]); // setGroupName when the chatName gets updated from "" -> value

  const [submitting, setSubmitting] = useState(false);
  const handleSubmit = async () => {
    if (groupName == "") {
      setIsError(true);
      return;
    }
    try {
      setSubmitting(true);
      const response = await ChatInstance.put("/renamegroup", {
        chatId: selectedChat._id,
        chatName: groupName,
      });
      setSelectedChat(response.data.data);
      displayToast(true, response.data.message);
      updateChats(response.data.data);
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    } finally {
      setSubmitting(false);
      setRename(false);
    }
  };

  const [isError, setIsError] = useState(false);

  const handleNameChange = (e: any) => {
    // update the type of event
    setGroupName(e.target.value);
    if (e.target.value !== "") setIsError(false);
    else setIsError(true);
  };

  return (
    <>
      <span onClick={onOpen}>{children}</span>

      <Modal
        isOpen={isOpen}
        onClose={handleModalClose}
        isCentered={true}
        size="md"
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader fontSize="md">
            {!rename ? (
              <Box display="flex" gap={2} alignItems="center">
                <Box>{chatName}</Box>
                <IconButton
                  aria-label="Rename group"
                  icon={<MdModeEdit />}
                  size="sm"
                  onClick={() => setRename(!rename)}
                />
              </Box>
            ) : (
              <FormControl
                display="flex"
                gap={2}
                alignItems="center"
                isInvalid={isError}
              >
                <Box display="flex" flexDirection="column" width="75%">
                  <Input
                    size="sm"
                    type="text"
                    value={groupName}
                    onChange={handleNameChange}
                  />
                  <FormErrorMessage fontSize="9px">Required</FormErrorMessage>
                </Box>
                <IconButton
                  aria-label="Submit Name"
                  icon={<CheckIcon />}
                  size="sm"
                  onClick={handleSubmit}
                  isLoading={submitting}
                />
              </FormControl>
            )}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <UpdateGroupTab />
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default UpdateGroupChatModal;
