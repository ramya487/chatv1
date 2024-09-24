import { create } from 'zustand'

interface MiscState {
    selectedMembers: Array<any>;
    setSelectedMembers: (user: any) => void;
    deleteSelectedMember: (id: string) => void;
    clearSelectedMembers: () => void;
    newMembers: Array<any>;
    setNewMembers: (user: any) => void;
    deleteNewMember: (id: string) => void;
    clearNewMembers: () => void;
}

const useMiscStore = create<MiscState>()((set) => ({
    selectedMembers: [], // create group chat - modal -> selected members
    setSelectedMembers: (user) => set((state) => ({selectedMembers: [...state.selectedMembers, user]})),
    deleteSelectedMember: (id) => set((state) => ({selectedMembers: state.selectedMembers.filter(item => item._id != id)})),
    clearSelectedMembers: () => set((state) => ({selectedMembers: []})),

    newMembers: [], // update group chat - modal -> add new members - selected members
    setNewMembers: (user) => set((state) => ({newMembers: [...state.newMembers, user]})),
    deleteNewMember: (id) => set((state) => ({newMembers: state.newMembers.filter(item => item._id != id)})),
    clearNewMembers: () => set((state) => ({newMembers: []}))
}))

export default useMiscStore;