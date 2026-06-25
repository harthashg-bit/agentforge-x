import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import ExecutiveOverview from '../components/dashboard/ExecutiveOverview';
import AgentControlCenter from '../components/agents/AgentControlCenter';
import WorkflowAutomationHub from '../components/workflows/WorkflowAutomationHub';
import AnalyticsDashboard from '../components/analytics/AnalyticsDashboard';
import MemoryVault from '../components/memory/MemoryVault';
import ResearchCenter from '../components/research/ResearchCenter';
import TaskManagementBoard from '../components/tasks/TaskManagementBoard';
import NotificationCenter from '../components/notifications/NotificationCenter';
import SystemHealthDashboard from '../components/system/SystemHealthDashboard';
import VoiceCommandCenter from '../components/voice/VoiceCommandCenter';
import AICommandCenter from '../components/commandCenter/AICommandCenter';

export const DashboardPage = () => {
  const { currentView } = useDashboard();

  const renderView = () => {
    switch (currentView) {
      case 'agents':
        return <AgentControlCenter />;
      case 'workflows':
        return <WorkflowAutomationHub />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'memory':
        return <MemoryVault />;
      case 'research':
        return <ResearchCenter />;
      case 'tasks':
        return <TaskManagementBoard />;
      case 'notifications':
        return <NotificationCenter />;
      case 'system':
        return <SystemHealthDashboard />;
      case 'voice':
        return <VoiceCommandCenter />;
      case 'overview':
      default:
        // Unified dashboard view that consolidates primary executive metrics, CLI commands, and active pipelines
        return (
          <div className="space-y-6">
            {/* KPI Executive Overview */}
            <ExecutiveOverview />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column (2/3 size): AI Command Terminal Shell */}
              <div className="lg:col-span-2">
                <AICommandCenter />
              </div>

              {/* Right Column (1/3 size): Real-time System telemetry list */}
              <div className="lg:col-span-1">
                <SystemHealthDashboard />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="animate-fadeIn transition-opacity duration-300">
      {renderView()}
    </div>
  );
};

export default DashboardPage;
