import { useDashboard } from '../context/DashboardContext';

export const useNotifications = () => {
  const { notifications, markNotifRead, clearAllNotifications } = useDashboard();
  return { notifications, markNotifRead, clearAllNotifications };
};

export default useNotifications;
