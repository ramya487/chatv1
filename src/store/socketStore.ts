import { create } from "zustand";

interface SocketState {
  socket: any;
  setSocket: (socket: any) => void;
}

const useSocketStore = create<SocketState>()((set) => ({
  socket: null,
  setSocket: (socket) => set((state) => ({ socket: socket })),
}));

export default useSocketStore;
