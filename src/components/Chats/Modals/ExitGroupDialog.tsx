import React from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  AlertDialogCloseButton,
  useDisclosure,
  Button,
} from "@chakra-ui/react";
import useChatStore from "@/store/chatStore";

interface Props {
  children: JSX.Element;
}

const ExitGroupDialog: React.FC<Props> = ({ children }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cancelRef = React.useRef(null);


  // chatStore
  const { selectedChat } = useChatStore();

  return (
    <>
      <span onClick={onOpen}>{children}</span>

      <AlertDialog
        isOpen={isOpen}
        leastDestructiveRef={cancelRef}
        onClose={onClose}
        isCentered={true}
        size="sm"
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="sm" fontWeight="bold">
              Exit Group?
            </AlertDialogHeader>

            <AlertDialogBody fontSize="xs">Are you sure to exit group "{selectedChat.chatName}" ?</AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onClose} size="sm" fontSize="xs">
                Cancel
              </Button>
              <Button colorScheme="red" onClick={onClose} ml={3} size="sm" fontSize="xs">
                Exit
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  );
};

export default ExitGroupDialog;
