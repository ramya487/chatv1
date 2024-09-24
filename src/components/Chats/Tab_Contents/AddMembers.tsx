import displayToast from "@/utils/displayToast";
import generateMessage from "@/utils/messageCheck";
import { Box, Button, Input } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { instance as ChatInstance } from "@/axios/chat";
import GroupModalListItem from "@/components/ListItems/GroupModalListItem";
import useMiscStore from "@/store/miscStore";
import useChatStore from "@/store/chatStore";
import AddMembersListItem from "@/components/ListItems/AddMembersListItem";
import UserBadge from "@/components/ListItems/UserBadge";

const AddMembers = () => {
  const [user, setUser] = useState("");
  const [allUsers, setAllUsers] = useState([]);
  const [requiredUsers, setRequiredUsers] = useState([]);

  // miscStore
  const { newMembers, setNewMembers, deleteNewMember, clearNewMembers } = useMiscStore();

  // chatStore
  const { selectedChat, setSelectedChat, updateChats } = useChatStore();

  const fetchUsers = async () => {
    try {
      const response = await ChatInstance.get("/searchuser", {
        params: {
          user,
        },
      });
      setAllUsers(response.data.data);
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // to set requiredUsers based upon search user
  useEffect(() => {
    if (user == "" || !user) setRequiredUsers(allUsers);
    else
      setRequiredUsers(
        allUsers.filter(
          (item: any) => item.name.includes(user) || item.email.includes(user)
        )
      );
  }, [user, allUsers]);

  // add members to newMembers array
  const handleClick = (item: any) => {
    const alreadyAdded = newMembers.some(
      (element: any) => element._id == item._id
    );
    if (!alreadyAdded) setNewMembers(item);
    else displayToast(false, "Already Added");
  };

  // remove members from newMembers array
  const handleDelete = (id: string) => {
    deleteNewMember(id);
  };

  const mapFnLogic = (item: any) => {
    // returns jsx
    const alreadyAMember = selectedChat.users.some(
      (element: any) => element._id == item._id
    );
    if (alreadyAMember) {
      return <AddMembersListItem item={item} />;
    } else {
      return (
        <GroupModalListItem item={item} handleClick={() => handleClick(item)} />
      );
    }
  };

  const [submitting, setSubmitting] = useState(false);
  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      const response = await ChatInstance.put("/addtogroup", {
        chatId: selectedChat._id,
        userIds: newMembers,
      });
      setSelectedChat(response.data.data);
      updateChats(response.data.data);
      displayToast(true, response.data.message);
    } catch (error: any) {
      displayToast(false, generateMessage(error.response));
    } finally {
      setSubmitting(false);
      clearNewMembers();
    }
  };

  return (
    <Box display="flex" flexDirection="column" gap={1}>
      <Input
        placeholder="Search User"
        size="xs"
        onChange={(e) => setUser(e.target.value)}
        value={user}
      />
      {newMembers.length > 0 && (
        <Box display="flex" gap={2} flexWrap="wrap" marginTop={2}>
          {newMembers.map((item: any) => (
            <UserBadge
              name={item.name}
              handleDelete={() => handleDelete(item._id)}
            />
          ))}
        </Box>
      )}
      <Box
        height="230px"
        display="flex"
        flexDirection="column"
        gap="3px"
        overflowY="auto"
        alignItems="center"
        marginTop={2}
        paddingRight={1}
      >
        {requiredUsers.length == 0 ? (
          <>No Users</>
        ) : (
          requiredUsers.map((item: any) => mapFnLogic(item))
        )}
      </Box>
      <Box display="flex" justifyContent="end">
        <Button
          colorScheme="gray"
          mr={3}
          onClick={handleSubmit}
          size="xs"
          padding="15px"
          isLoading={submitting}
        >
          Add Members
        </Button>
      </Box>
    </Box>
  );
};

export default AddMembers;
