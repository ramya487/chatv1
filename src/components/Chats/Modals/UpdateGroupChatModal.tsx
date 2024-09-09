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
} from "@chakra-ui/react";
import UpdateGroupTab from "../Tab_Contents/UpdateGroupTab";

import { MdModeEdit } from "react-icons/md";
import { IconButton } from "@chakra-ui/react";
import { CheckIcon } from '@chakra-ui/icons'

interface Props {
  children: JSX.Element;
  chatName: string;
}

const UpdateGroupChatModal: React.FC<Props> = ({ children, chatName }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [rename, setRename] = useState(false); // boolean
  const [groupName, setGroupName] = useState(""); // string

  useEffect(() => {
    setGroupName(chatName);
  }, [chatName]); // setGroupName when the chatName gets updated from "" -> value

  useEffect(() => {
    console.log("groupName: ", groupName);
  });

  return (
    <>
      <span onClick={onOpen}>{children}</span>

      <Modal isOpen={isOpen} onClose={onClose} isCentered={true} size="md">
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
              <Box display="flex" gap={2} alignItems="center">
                <Input
                  size="sm"
                  type="text"
                  width="75%"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                />
                <IconButton
                    aria-label="Submit Name"
                    icon={<CheckIcon />}
                    size="sm"
                    onClick={() => setRename(!rename)}
                  />
              </Box>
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
