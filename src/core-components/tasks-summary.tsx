import { Badge } from "../components/badge";
import { Text } from "../components/text";
import { useTasks } from "../hooks/use-tasks";

export function TasksSummary() {
  const { concludedTasks, createdTasksCount } = useTasks()
  return (
    <>
      <div className="flex items-center gap-2">
        <Text className="text-gray-300!" variant="body-sm-bold">
          Tarefas criadas
        </Text>
        <Badge variant="secondary">{createdTasksCount}</Badge>
      </div>

      <div className="flex items-center gap-2">
        <Text className="text-gray-300!" variant="body-sm-bold">
          Concluídas
        </Text>
        <Badge variant="primary">{concludedTasks} de {createdTasksCount}</Badge>
      </div>
    </>
  );
}