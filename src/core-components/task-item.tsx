import { useState } from "react";
import { cx } from "class-variance-authority";

import { ButtonIcon } from "../components/button-icon";
import { Card } from "../components/card";
import { InputCheckbox } from "../components/input-checkbox";
import { Text } from "../components/text";
import { InputText } from "../components/input-text";

import TrashIcon from "../assets/icons/trash.svg?react";
import PencilIcon from "../assets/icons/pencil.svg?react";
import XIcon from "../assets/icons/x.svg?react";
import CheckIcon from "../assets/icons/check.svg?react";

import { TaskState, type Task } from "../models/task";
import { useTask } from "../hooks/use-task";

interface TaskItemProps {
  task: Task
}

export function TaskItem({ task }: TaskItemProps) {
  const [taskTitle, setTaskTitle] = useState(task.title)
  const [isEditing, setIsEditing] = useState(task?.state === TaskState.Creating);
  const { updateTask, updateTaskStatus, deleteTask } = useTask()

  function handleEditTask() {
    setIsEditing(true);
  }

  function handleExitEditTask() {
    if (task.state === TaskState.Creating) {
      handleDeleteTask();
    }
    
    setIsEditing(false);
  }

  function handleChangeTaskTitle(event: React.ChangeEvent<HTMLInputElement>) {
    setTaskTitle(event.target.value || "")
  }

  function handleUpdateTaskStatus(event: React.ChangeEvent<HTMLInputElement>) {
    const { checked } = event.target

    updateTaskStatus(task.id, checked)
  }

  function handleSaveTask(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    updateTask(task.id, {
      title: taskTitle
    })
    setIsEditing(false)
  }

  function handleDeleteTask() {
    deleteTask(task.id)
  }

  return (
    <Card size="md">
      {!isEditing ? (
        <div className="flex items-center gap-4">
          <InputCheckbox
            checked={task?.concluded}
            onChange={handleUpdateTaskStatus}
          />
          <Text className={cx("flex-1", {
            "line-through": task?.concluded
          })}
          >
            {task.title}
          </Text>
          <div className="flex gap-1">
            <ButtonIcon
              icon={TrashIcon}
              variant="tertiary"
              onClick={handleDeleteTask}
            />
            <ButtonIcon
              icon={PencilIcon}
              variant="tertiary"
              onClick={handleEditTask}
            />
          </div>
        </div>
      ) : (
        <form className="flex items-center gap-4" onSubmit={handleSaveTask}>
          <InputText
            className="flex-1"
            required
            autoFocus
            value={taskTitle}
            onChange={handleChangeTaskTitle}
          />
          <div className="flex gap-1">
            <ButtonIcon
              icon={XIcon}
              variant="secondary"
              onClick={handleExitEditTask}
              type="button"
            />
            <ButtonIcon icon={CheckIcon} variant="primary" type="submit" />
          </div>
        </form>
      )}
    </Card>
  );
}