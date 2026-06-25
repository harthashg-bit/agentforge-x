import { useDashboard } from '../context/DashboardContext';

export const useWorkflows = () => {
  const { workflows, createWorkflow, runWorkflow, updateWorkflowStatus, deleteWorkflow } = useDashboard();
  return { workflows, createWorkflow, runWorkflow, updateWorkflowStatus, deleteWorkflow };
};

export default useWorkflows;
