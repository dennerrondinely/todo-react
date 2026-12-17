import useLocalStorage from "use-local-storage";
import { TASKS_KEY, TaskState, type Task } from "../models/task";

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(TASKS_KEY, []);
  return {
    tasks,
    createdTasksCount: tasks.filter((task) => task.state === TaskState.Created).length,
    concludedTasks: tasks.filter((task) => task.concluded).length,
    hasCreatingTask: tasks.some((task) => task.state === TaskState.Creating),
    setTasks,
  };
}
