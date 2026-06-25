import { useDashboard } from '../context/DashboardContext';

export const useVoiceCenter = () => {
  const { voiceLogs, runVoiceCommand } = useDashboard();
  return { voiceLogs, runVoiceCommand };
};

export default useVoiceCenter;
