import { create } from "zustand";

type AuthenticationType = {
  email: string;
  setEmail: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
};

export const useAuthenticationStore = create<AuthenticationType>()((set) => ({
  email: "",
  setEmail: (val) => {
    set((state) => {
      return { email: state.email + val };
    });
  },
  password: "",
  setPassword: (val) => {
    set((state) => {
      return { password: state.password + val };
    });
  },
}));

type TaskType = {
  search: string;
  setSearch: (val: string) => void;
  taskChosen: number;
  setTaskChosen: (val: number) => void;
};

export const useTaskStore = create<TaskType>()((set) => ({
  search: "",
  setSearch: (val) => {
    set((state) => {
      return { search: val };
    });
  },
  taskChosen: 0,
  setTaskChosen: (val) => {
    set((state) => {
      return { taskChosen: val };
    });
  },
}));
