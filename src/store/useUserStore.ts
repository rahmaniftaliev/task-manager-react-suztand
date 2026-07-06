import { create } from "zustand";

// every user can add file can send message have a profile picture and can have a name and email
interface User {
  id: number;
  name: string;
  email: string;
  profilePicture: string;
}

interface UserStore {
  users: User[];
  addUser: (name: string, email: string, profilePicture: string) => void;
  updateUser: (
    id: number,
    name: string,
    email: string,
    profilePicture: string,
  ) => void;
  deleteUser: (id: number) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  addUser: (name: string, email: string, profilePicture: string) =>
    set((state) => ({
      users: [
        ...state.users,
        { id: Date.now(), name, email, profilePicture },
      ],
    })),
    updateUser: (id: number, name: string, email: string, profilePicture: string) =>
    set((state) => ({
        users: state.users.map((user) =>
            user.id === id ? { ...user, name, email, profilePicture } : user
        ),
    })),
    deleteUser: (id: number) =>
    set((state) => ({
        users: state.users.filter((user) => user.id !== id),
    })),
}));
