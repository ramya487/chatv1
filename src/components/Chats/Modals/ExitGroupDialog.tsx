import React, { useState } from "react";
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
import useProfileStore from "@/store/profileStore";
import { instance as ChatInstance } from "@/axios/chat";
import displayToast from "@/utils/displayToast";
import generateMessage from "@/utils/messageCheck";

interface Props {
  children: JSX.Element;
}

const ExitGroupDialog: React.FC<Props> = ({ children }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cancelRef = React.useRef(null);

  // chatStore
  const { selectedChat, setSelectedChat, removeChat } = useChatStore();
  const { profile } = useProfileStore();

  const [loading, setLoading] = useState(false);
  const handleExit = async (chatId: string) => {
    setLoading(true);
    try {
      const response = await ChatInstance.put("/removefromgroup", {
        chatId: selectedChat._id,
        userId: profile.id,
      });
      setSelectedChat(false);
      removeChat(chatId);
      displayToast(true, "Group exit successful");
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    } finally {
      onClose();
      setLoading(false);
    }
  };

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

            <AlertDialogBody fontSize="xs">
              Are you sure to exit group "{selectedChat.chatName}" ?
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onClose} size="sm" fontSize="xs">
                Cancel
              </Button>
              <Button
                colorScheme="red"
                onClick={() => handleExit(selectedChat._id)}
                ml={3}
                size="sm"
                fontSize="xs"
                isLoading={loading}
              >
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
