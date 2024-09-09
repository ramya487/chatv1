import { create } from 'zustand'

interface ChatState {
    chats: Array<any>;
    setChats: (chats: Array<any>) => void;
    addChat: (chat: any) => void;
    selectedChat: boolean | any;
    setSelectedChat: (chat: any) => void;
}

const useChatStore = create<ChatState>()((set) => ({
    chats: [],
    setChats: (chatList) => set((state) => ({chats: chatList})),
    addChat: (chat) => set((state) => ({chats: [...state.chats, chat]})),
    selectedChat: false,
    setSelectedChat: (chat) => set((state) => ({selectedChat: chat}))
}))

export default useChatStore;