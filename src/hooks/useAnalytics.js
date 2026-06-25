import { useDashboard } from '../context/DashboardContext';

export const useAnalytics = () => {
  const { analyticsData, systemMetrics } = useDashboard();
  return { analyticsData, systemMetrics };
};

export default useAnalytics;
