import React, { useRef } from "react";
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
  Input,
} from "@chakra-ui/react";
import Image from "next/image";
import { IconButton } from "@chakra-ui/react";
import { EditIcon } from "@chakra-ui/icons";
import { ImageModal } from "./ImageModal";
import useProfileStore from "@/store/profileStore";

interface Props {
  children: JSX.Element;
  name: string;
  email: string;
}

const UserProfileModal: React.FC<Props> = ({ children, name, email }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const fileInputRef: any = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    fileInputRef.current.click();
  };

  // profile store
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
                src={!profile.pic ? "/avatar.jpg" : profile.pic as string} // need to change it + set config
                alt="Profile Image"
                height={120}
                className="rounded-full w-36 h-36"
              />
              <IconButton
                position="relative"
                bottom={8}
                left={24}
                aria-label="Edit Image"
                size="sm"
                rounded="full"
                icon={<EditIcon />}
                onClick={handleClick}
              />
            </Box>
            <ImageModal fileInputRef={fileInputRef} />
            <Text>{name}</Text>
            <Text fontSize="xs">{email}</Text>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default UserProfileModal;
