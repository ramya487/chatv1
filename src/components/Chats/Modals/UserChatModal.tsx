import React, { useEffect, useRef } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Box,
  Text,
  Input,
} from "@chakra-ui/react";
import Image from "next/image";

interface Props {
  children: JSX.Element;
  name: string;
  email: string;
  pic: string;
}

const UserProfileModal: React.FC<Props> = ({ children, name, email, pic }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  useEffect(() => {
    console.log(pic);
  },[])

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
                width={300}
                height={120}
                src={!pic ? "/avatar.jpg" : pic as string}
                alt="Profile Image"
                className="rounded-full w-36 h-36"
              ></Image>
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
