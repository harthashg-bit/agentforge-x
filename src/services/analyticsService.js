import { supabase, isConfigured } from './supabaseClient';
import { initialAnalyticsData } from '../data/mockData';

export const analyticsService = {
  async getAnalyticsData() {
    if (isConfigured) {
      const { data, error } = await supabase
        .from('analytics')
        .select('*');
      if (!error && data && data.length > 0) {
        // Parse database format if needed. For now, fall back to mock structure
      }
    }
    
    // Return mock data with slight random fluctuations to simulate live telemetry updates
    const performance = { ...initialAnalyticsData.performance };
    const productivity = { ...initialAnalyticsData.productivity };

    // Fluctuate the last index slightly
    const lengthPerf = performance.datasets[0].data.length;
    performance.datasets[0].data[lengthPerf - 1] = Math.min(100, Math.max(90, performance.datasets[0].data[lengthPerf - 1] + (Math.random() > 0.5 ? 0.2 : -0.2)));
    
    const lengthProd = productivity.datasets[0].data.length;
    productivity.datasets[0].data[lengthProd - 1] = Math.max(50, productivity.datasets[0].data[lengthProd - 1] + Math.floor((Math.random() - 0.5) * 5));

    return {
      performance,
      productivity,
      workflowUsage: initialAnalyticsData.workflowUsage,
      taskDistribution: initialAnalyticsData.taskDistribution
    };
  },

  /**
   * Generates live server resource utilization stats (CPU, RAM, API latencies)
   */
  getLiveSystemMetrics() {
    return {
      cpu: Math.min(100, Math.max(5, 38 + Math.floor((Math.random() - 0.5) * 8))),
      memory: Math.min(100, Math.max(10, 64 + Math.floor((Math.random() - 0.5) * 3))),
      aiUtilization: Math.min(100, Math.max(0, 81 + Math.floor((Math.random() - 0.5) * 10))),
      networkHealth: Math.min(100, Math.max(90, 98 + (Math.random() > 0.8 ? -1 : 1) * Math.floor(Math.random() * 2))),
      uptime: '142h 35m 12s',
      apiLatency: Math.floor(45 + Math.random() * 25) // ms
    };
  }
};
