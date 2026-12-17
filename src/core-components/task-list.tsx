import { Button } from "../components/button";
import { TaskItem } from "./task-item";

import PlusIcon from "../assets/icons/plus.svg?react";
import { useTasks } from "../hooks/use-tasks";
import { useTask } from "../hooks/use-task";

export function TasksList() {
  const { tasks, hasCreatingTask } = useTasks()
  const { prepareTask } = useTask()

  function handleNewTask() {
    prepareTask()
  }
  return (
    <>
      <section>
        <Button
          icon={PlusIcon}
          className="w-full"
          onClick={handleNewTask}
          disabled={hasCreatingTask}
        >
          Nova tarefa
        </Button>
      </section>

      <section className="space-y-2">
        {tasks.map(task =>
          <TaskItem key={task.id} task={task} />
        )}
      </section>
    </>
  );
}