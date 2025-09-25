import { create } from "zustand";
import { tagType } from "./taskList";

const sampleTag: tagType = {
  name: "Select a category...",
  icon: "alert",
};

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

export type taskT = {
  title: string;
  category: tagType;
  description: string;
  budget: string;
};

const sampleTask: taskT = {
  title: "",
  category: {
    icon: "alert",
    name: "Select a category...",
  },
  description: "",
  budget: "",
};

type newTaskType = {
  showCategory: boolean;
  setShowCategory: (val: boolean) => void;
  task: taskT;
  setTaskTitle: (val: string) => void;
  setTaskCategory: (val: tagType) => void;
  setTaskDescription: (val: string) => void;
  setTaskBudget: (val: string) => void;
};

export const useNewTaskStore = create<newTaskType>()((set) => ({
  showCategory: false,
  setShowCategory: (val) => {
    set((state) => {
      return { showCategory: val };
    });
  },
  task: sampleTask,
  setTaskTitle: (val) => {
    set((state) => {
      return {
        task: { ...state.task, title: val },
      };
    });
  },
  setTaskCategory: (val) => {
    set((state) => {
      return {
        task: {
          ...state.task,
          category: {
            ...state.task.category,
            icon: val.icon,
            name: val.name,
          },
        },
      };
    });
  },
  setTaskDescription: (val) => {
    set((state) => {
      return {
        task: { ...state.task, description: val },
      };
    });
  },
  setTaskBudget: (val) => {
    set((state) => {
      return {
        task: { ...state.task, budget: val },
      };
    });
  },
}));
