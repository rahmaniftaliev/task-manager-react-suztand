import { useEffect, useState } from "react";
import { useTaskStore } from "./store/useTaskStore";
import { useUserStore } from "./store/useUserStore";
import { useThemeStore } from "./store/useThemeStore";
import Layout from "./components/Layout";
import SideBar from "./components/SideBar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import type { TaskFilter } from "./components/SideBar";

const App = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const users = useUserStore((state) => state.users);
  const addUser = useUserStore((state) => state.addUser);
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const [filter, setFilter] = useState<TaskFilter>("all");

  useEffect(() => {
    if (users.length === 0) {
      addUser("Guest", "guest@example.com", "");
    }
  }, [users.length, addUser]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  const currentUser = users[0];

  const counts = {
    all: tasks.length,
    active: tasks.filter((t) => !t.done).length,
    done: tasks.filter((t) => t.done).length,
  };

  return (
    <Layout
      sidebar={
        <SideBar filter={filter} onFilterChange={setFilter} counts={counts} />
      }
    >
      <h1>Task Manager</h1>
      {currentUser && <TaskForm userId={currentUser.id} />}
      <TaskList filter={filter} />
    </Layout>
  );
};

export default App;
