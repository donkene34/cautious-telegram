import TaskChart from "./TaskChart";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tâches du projet</h1>
      <TaskForm projectId={id} />
      <TaskList projectId={id} />
      <TaskChart projectId={id} />
    </div>
  );
}
