import { useDashboard } from '../context/DashboardContext';

export const useTasks = () => {
  const { tasks, createTask, updateTaskStatus, deleteTask } = useDashboard();
  return { tasks, createTask, updateTaskStatus, deleteTask };
};

export default useTasks;
