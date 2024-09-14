import React from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Box,
  Text,
} from "@chakra-ui/react";
import Image from "next/image";
import useProfileStore from "@/store/profileStore";

interface Props {
  children: JSX.Element;
}

const UserProfileModal: React.FC<Props> = ({ children }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  // profileStore
  const { profile } = useProfileStore();

  return (
    <>
      <span onClick={onOpen}>{children}</span>

      <Modal isOpen={isOpen} onClose={onClose} size="xs" isCentered={true}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader></ModalHeader>
          <ModalCloseButton />
          <ModalBody
            display="flex"
            flexDirection="column"
            width="100%"
            gap={3}
            justifyContent="center"
            alignItems="center"
            padding={7}
          >
            <Box>
              <Image
                width={120}
                src="/quote.png" // need to change it + set config
                alt="Profile Image"
                height={120}
                className="rounded-full"
              />
            </Box>
            <Text>{profile.username}</Text>
            <Text fontSize="xs">{profile.email}</Text>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default UserProfileModal;
