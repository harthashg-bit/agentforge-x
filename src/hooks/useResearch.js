import { useDashboard } from '../context/DashboardContext';

export const useResearch = () => {
  const { reports, createReport } = useDashboard();
  return { reports, createReport };
};

export default useResearch;
