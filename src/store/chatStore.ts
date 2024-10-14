import { create } from 'zustand'

interface ChatState {
    chats: Array<any>;
    setChats: (chats: Array<any>) => void;
    addChat: (chat: any) => void;
    selectedChat: boolean | any;
    setSelectedChat: (chat: any) => void;
    updateChats: (updatedChat: any) => void;
    removeChat: (chatId: string) => void;
    selectedChatMessages: Array<any>;
    setSelectedChatMessages: (messages: Array<any>) => void;
    addNewMessage: (message: any) => void;
    filterAndAddChat: (chat: any) => void;
}

const useChatStore = create<ChatState>()((set) => ({
    chats: [],
    setChats: (chatList) => set((state) => ({chats: chatList})),
    addChat: (chat) => set((state) => ({chats: [...state.chats, chat]})),
    filterAndAddChat: (chat) => set((state) => {
        const updatedChats = state.chats.filter(item => item._id !== chat._id); // for updating the order of the chats list after receiving the latest message
        return ({chats: [chat, ...updatedChats]})
    }),
    selectedChat: false,
    setSelectedChat: (chat) => set((state) => ({selectedChat: chat})),
    updateChats: (updatedChat) => set((state) => {
        const updatedChats = state.chats.map((item) => {
            if (item._id != updatedChat._id) return item;
            else return updatedChat;
        }) // iterating and replacing the old chat with the updated chat in the same location
        return ({chats: updatedChats})
    }), // when a group is renamed the chats is updated: param - updated chat
    removeChat: (chatId) => set((state) => {
        const updatedChats = state.chats.filter((item) => item._id !== chatId) // removal of the particular chat (group) after exiting
        return ({chats: updatedChats})
    }),

    selectedChatMessages: [],
    setSelectedChatMessages: (messages) => set((state) => ({selectedChatMessages: messages})),
    addNewMessage: (message) => set((state) => ({selectedChatMessages: [...state.selectedChatMessages, message]}) ) 
}))

export default useChatStore;