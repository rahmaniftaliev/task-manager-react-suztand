import { create } from "zustand";
interface Task {
    id: number;
    userId: number;
    title: string;
    done: boolean;
}

interface TaskStore {
    tasks: Task[];
    addTask: (title: string, userId: number) => void;
    toggleTask: (id: number) => void;
    deleteTask: (id: number) => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
    tasks: [],
    addTask: (title: string, userId: number) =>
        set((state) => ({
            tasks: [
                ...state.tasks,
                { id: Date.now(), userId, title, done: false },
            ],
        })),
    toggleTask: (id: number) =>
        set((state) => ({
            tasks: state.tasks.map((task) =>
                task.id === id ? { ...task, done: !task.done } : task
            ),
        })),
    deleteTask: (id: number) =>
        set((state) => ({
            tasks: state.tasks.filter((task) => task.id !== id),
        })),
}));
