import { ArrowBackIcon, CheckIcon } from "@chakra-ui/icons";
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
  Input,
  Box,
  IconButton,
} from "@chakra-ui/react";
import Image from "next/image";
import { useState } from "react";

interface Props {
  fileInputRef: any;
}

export function ImageModal({ fileInputRef }: Props) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedImage, setSelectedImage] = useState<string | any>(null);

  const handleChange = (event: any) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(URL.createObjectURL(file));
      onOpen();
    }
  };

  const handleClick = () => {
    fileInputRef.current.click();
  }

  return (
    <>
      <span>
        <Input
          type="file"
          visibility="hidden"
          position="absolute"
          ref={fileInputRef}
          onChange={(e) => handleChange(e)}
        />
      </span>

      <Modal isOpen={isOpen} onClose={onClose} size="sm" isCentered={true}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader
            backgroundColor="#F5F7F8"
            display="flex"
            justifyContent="space-between"
            paddingY={4}
            fontSize="lg"
          >
            <Box>Set Profile</Box>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody
            padding={4}
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Image
              width={300}
              height={600}
              src={selectedImage}
              alt="Profile Image"
            ></Image>
          </ModalBody>

          <ModalFooter display="flex" gap={5}>
            <Button
              colorScheme="gray"
              rounded="lg"
              fontSize="sm"
              display="flex"
              gap={4}
              onClick={handleClick}
            >
              <Box>
                <ArrowBackIcon />
              </Box>
              <Box>Upload</Box>
            </Button>
            <IconButton
              aria-label="Search database"
              icon={<CheckIcon />}
              rounded="full"
            />
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
