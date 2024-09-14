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

interface Props {
  children: JSX.Element;
  name: string;
  email: string;
}

const UserProfileModal: React.FC<Props> = ({ children, name, email }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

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
            <Text>{name}</Text>
            <Text fontSize="xs">{email}</Text>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default UserProfileModal;
