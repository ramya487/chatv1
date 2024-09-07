const chatNameLogic = (item: any, profile: any) => {
  if (item.isGroupChat) return item.chatName;
  const usersArray = item.users;
  const obj1 = usersArray[0];
  const obj2 = usersArray[1];
  return obj1._id == profile.id ? obj2.name : obj1.name;
};

export default chatNameLogic
