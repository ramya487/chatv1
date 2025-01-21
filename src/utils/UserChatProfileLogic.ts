const userChatProfileLogic = (item: any, profile: any) => {
    const usersArray = item.users;
    const obj1 = usersArray[0];
    const obj2 = usersArray[1];
    return obj1._id == profile.id ? obj2.pic : obj1.pic;
  };
  
  export default userChatProfileLogic
  