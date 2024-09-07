import { create } from 'zustand'

interface ChatState {
    chats: Array<any>;
    setChats: (chats: Array<any>) => void;
    addChat: (chat: any) => void;
}

const useChatStore = create<ChatState>()((set) => ({
    chats: [],
    setChats: (chatList) => set((state) => ({chats: chatList})),
    addChat: (chat) => set((state) => ({chats: [...state.chats, chat]}))
}))

export default useChatStore;