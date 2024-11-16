const senderNameLogic = (chat: any, profile: any) => {
    if (!chat.latestMessage) return null;
    if (chat.latestMessage.sender._id == profile.id) return "You";
    else return chat.latestMessage.sender.name;
}
export default senderNameLogic;