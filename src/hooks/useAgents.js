import { useDashboard } from '../context/DashboardContext';

export const useAgents = () => {
  const { agents, createAgent, updateAgentStatus, deleteAgent } = useDashboard();
  return { agents, createAgent, updateAgentStatus, deleteAgent };
};

export default useAgents;
