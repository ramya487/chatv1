import React, { useRef, useState } from "react";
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
import { instance as ChatInstance } from "@/axios/chat";
import useChatStore from "@/store/chatStore";
import displayToast from "@/utils/displayToast";
import generateMessage from "@/utils/messageCheck";

interface Props {
  children: JSX.Element;
  member: string;
  groupName: string;
  memId: string;
}

const DeleteDialog: React.FC<Props> = ({
  children,
  member,
  groupName,
  memId,
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const cancelRef = useRef(null);

  // chatStore
  const { selectedChat, updateChats, setSelectedChat } = useChatStore();

  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    try {
      setLoading(true);
      const response = await ChatInstance.put("/removefromgroup", {
        chatId: selectedChat._id,
        userId: memId,
      });
      updateChats(response.data.data);
      setSelectedChat(response.data.data);
      displayToast(true, response.data.message);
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
              Delete User
            </AlertDialogHeader>

            <AlertDialogBody fontSize="xs">
              Remove {member} from "{groupName}" group?
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onClose} fontSize="xs" size="sm">
                Cancel
              </Button>
              <Button
                colorScheme="red"
                onClick={handleDelete}
                fontSize="xs"
                ml={3}
                size="sm"
                isLoading={loading}
              >
                Delete
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  );
};

export default DeleteDialog;
