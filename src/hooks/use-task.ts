import { TaskState, type Task } from "../models/task";
import { getId } from "../utils/getId";
import { useTasks } from "./use-tasks";

export function useTask() {
  const { tasks, setTasks } = useTasks();

  function prepareTask() {
    setTasks([
      ...tasks,
      {
        id: getId(),
        title: "",
        state: TaskState.Creating,
      },
    ]);
  }

  function updateTask(id: Task["id"], payload: { title: Task["title"] }) {
    const updatedTask = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          ...payload,
          state: TaskState.Created,
        };
      }

      return task;
    });

    setTasks(updatedTask);
  }

  function updateTaskStatus(id: Task["id"], concluded: boolean) {
    const updatedTask = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          concluded,
        };
      }

      return task;
    });

    setTasks(updatedTask);
  }

  function deleteTask(id: Task["id"]) {
    const filteredTasks = tasks.filter((task) => task.id !== id);

    setTasks(filteredTasks);
  }

  return {
    prepareTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  };
}
