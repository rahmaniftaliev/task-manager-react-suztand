import { useState } from "react";
import { useTaskStore } from "../store/useTaskStore";
import type { TaskFilter } from "./SideBar";
import Button from "./Button";
import Modal from "./Modal";

interface TaskListProps {
  filter: TaskFilter;
}

const TaskList = ({ filter }: TaskListProps) => {
  const tasks = useTaskStore((state) => state.tasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  const confirmDelete = () => {
    if (pendingDeleteId !== null) {
      deleteTask(pendingDeleteId);
      setPendingDeleteId(null);
    }
  };

  return (
    <div>
      <h2>Task List</h2>
      {filteredTasks.length === 0 ? (
        <p className="text-sm text-[var(--text)]">No tasks here yet.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] px-4 py-3"
            >
              <label className="flex flex-1 items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                <span
                  className={`text-sm ${
                    task.done
                      ? "text-[var(--text)] line-through"
                      : "text-[var(--text-h)]"
                  }`}
                >
                  {task.title}
                </span>
              </label>
              <Button variant="danger" onClick={() => setPendingDeleteId(task.id)}>
                Delete
              </Button>
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={pendingDeleteId !== null}
        title="Delete task?"
        onClose={() => setPendingDeleteId(null)}
      >
        <p className="mb-4 text-sm text-[var(--text)]">
          This action cannot be undone.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setPendingDeleteId(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default TaskList;
