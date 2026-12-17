import { TaskState } from "../models/task";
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
  return {
    prepareTask,
  };
}
