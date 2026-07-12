import { useState } from "react";
import type { FormEvent } from "react";
import { useTaskStore } from "../store/useTaskStore";
import Input from "./Input";
import Button from "./Button";

interface TaskFormProps {
  userId: number;
}

const TaskForm = ({ userId }: TaskFormProps) => {
  const [title, setTitle] = useState("");
  const addTask = useTaskStore((state) => state.addTask);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    addTask(trimmed, userId);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex items-end gap-3">
      <Input
        id="new-task"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Button type="submit">Add task</Button>
    </form>
  );
};

export default TaskForm;
