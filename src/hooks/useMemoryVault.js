import { useDashboard } from '../context/DashboardContext';

export const useMemoryVault = () => {
  const { memories, createMemory } = useDashboard();
  return { memories, createMemory };
};

export default useMemoryVault;
