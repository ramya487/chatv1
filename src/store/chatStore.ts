import { create } from 'zustand'

interface ChatState {
    chats: Array<any>;
    setChats: (chats: Array<any>) => void
}

const useChatStore = create<ChatState>()((set) => ({
    chats: [],
    setChats: (chatList) => set((state) => ({chats: chatList}))
}))

export default useChatStore;