import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { agentService } from '../services/agentService';
import { workflowService } from '../services/workflowService';
import { taskService } from '../services/taskService';
import { notificationService } from '../services/notificationService';
import { memoryService } from '../services/memoryService';
import { researchService } from '../services/researchService';
import { voiceService } from '../services/voiceService';
import { analyticsService } from '../services/analyticsService';
import { aiService } from '../services/aiService';

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [currentView, setCurrentView] = useState('overview');
  const [agents, setAgents] = useState([]);
  const [workflows, setWorkflows] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [memories, setMemories] = useState([]);
  const [reports, setReports] = useState([]);
  const [voiceLogs, setVoiceLogs] = useState([]);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [systemMetrics, setSystemMetrics] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [terminalHistory, setTerminalHistory] = useState([
    { text: "AgentForge X OS [Version 4.12.0]", type: "info" },
    { text: "Kernel status: ACTIVE. Relational database offline fallback enabled.", type: "info" },
    { text: "Type /help or speak to prompt command strings.", type: "prompt" }
  ]);

  // Load initial data
  const loadData = useCallback(async () => {
    try {
      const ags = await agentService.getAgents();
      const wfs = await workflowService.getWorkflows();
      const tks = await taskService.getTasks();
      const nts = await notificationService.getNotifications();
      const mems = await memoryService.getMemories();
      const reps = await researchService.getReports();
      const vls = await voiceService.getVoiceLogs();
      const ant = await analyticsService.getAnalyticsData();
      
      setAgents(ags);
      setWorkflows(wfs);
      setTasks(tks);
      setNotifications(nts);
      setMemories(mems);
      setReports(reps);
      setVoiceLogs(vls);
      setAnalyticsData(ant);
      setSystemMetrics(analyticsService.getLiveSystemMetrics());
    } catch (err) {
      console.error('[DashboardContext] Error loading initial states:', err);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Background Telemetry & Event Ticker
  useEffect(() => {
    const timer = setInterval(() => {
      // 1. Update system metrics
      setSystemMetrics(analyticsService.getLiveSystemMetrics());

      // 2. Fluctuate Analytics slightly
      analyticsService.getAnalyticsData().then(data => {
        setAnalyticsData(data);
      });

      // 3. Random background system logs (15% chance every tick)
      if (Math.random() < 0.15) {
        const events = [
          { title: "Optimizer Check", msg: "Disk space garbage collection cleared 1.2GB caches.", type: "system", sev: "info" },
          { title: "API Ping Latency", msg: "Network gateway latency dropped to 41ms.", type: "system", sev: "success" },
          { title: "Agent Self-Reflection", msg: "Atlas-Data indexed 14 new web articles on Agentic AI.", type: "agent", sev: "info" },
          { title: "Database Audit", msg: "Row lock check cleared. 0 deadlocks detected.", type: "system", sev: "info" }
        ];
        const event = events[Math.floor(Math.random() * events.length)];
        notificationService.createNotification(event.title, event.msg, event.type, event.sev).then(() => {
          notificationService.getNotifications().then(setNotifications);
        });
      }
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // Agent mutations
  const createAgent = async (agent) => {
    const newAg = await agentService.createAgent(agent);
    await loadData();
    return newAg;
  };

  const updateAgentStatus = async (id, status) => {
    await agentService.updateAgent(id, { status, last_activity: `Set to ${status} just now` });
    await loadData();
  };

  const deleteAgent = async (id) => {
    await agentService.deleteAgent(id);
    await loadData();
  };

  // Workflow mutations
  const createWorkflow = async (workflow) => {
    const newWf = await workflowService.createWorkflow(workflow);
    await loadData();
    return newWf;
  };

  const runWorkflow = async (id) => {
    const workflowsCopy = [...workflows];
    const wf = workflowsCopy.find(w => w.id === id);
    if (wf) {
      await workflowService.updateWorkflow(id, {
        status: 'Running',
        runs_count: wf.runs_count + 1
      });
      await loadData();

      await notificationService.createNotification(
        'Workflow Manual Execution',
        `Workflow '${wf.name}' triggered via UI controls.`,
        'workflow',
        'info'
      );
      await loadData();

      // Simulate completion after 5s
      setTimeout(async () => {
        const wfs = await workflowService.getWorkflows();
        const activeWf = wfs.find(w => w.id === id);
        if (activeWf) {
          await workflowService.updateWorkflow(id, {
            status: 'Active',
            success_rate: Math.min(100, Math.max(80, activeWf.success_rate + (Math.random() > 0.5 ? 1 : -1)))
          });
          await notificationService.createNotification(
            'Workflow Executed',
            `Workflow '${activeWf.name}' completed all steps successfully.`,
            'workflow',
            'success'
          );
          await loadData();
        }
      }, 5000);
    }
  };

  const updateWorkflowStatus = async (id, status) => {
    await workflowService.updateWorkflow(id, { status });
    await loadData();
  };

  const deleteWorkflow = async (id) => {
    await workflowService.deleteWorkflow(id);
    await loadData();
  };

  // Task mutations
  const createTask = async (task) => {
    const newT = await taskService.createTask(task);
    await loadData();
    return newT;
  };

  const updateTaskStatus = async (id, status) => {
    let progress = 0;
    if (status === 'In Progress') progress = 35;
    if (status === 'Completed') progress = 100;
    
    await taskService.updateTask(id, { status, progress });
    await loadData();
  };

  const deleteTask = async (id) => {
    await taskService.deleteTask(id);
    await loadData();
  };

  // Notification mutations
  const markNotifRead = async (id) => {
    await notificationService.markAsRead(id);
    await loadData();
  };

  const clearAllNotifications = async () => {
    await notificationService.clearAll();
    await loadData();
  };

  // Memory mutations
  const createMemory = async (record) => {
    const newMem = await memoryService.createMemory(record);
    await loadData();
    return newMem;
  };

  // Research mutations
  const createReport = async (report) => {
    const newRep = await researchService.createReport(report);
    await loadData();
    return newRep;
  };

  // Voice command logger & executor
  const runVoiceCommand = async (transcript, confidence) => {
    const voiceLog = await voiceService.logVoiceCommand(transcript, confidence);
    await loadData();
    
    if (voiceLog.command !== 'None') {
      // Execute the command in context
      await executeTerminalCommand(voiceLog.command);
    }
  };

  // Execute terminal CLI commands
  const executeTerminalCommand = async (commandStr) => {
    setTerminalHistory(prev => [...prev, { text: `> ${commandStr}`, type: "command" }]);
    
    const response = await aiService.processCommand(commandStr, {
      onAgentsChange: loadData,
      onWorkflowsChange: loadData,
      onTasksChange: loadData,
      onNotificationsChange: loadData
    });

    setTerminalHistory(prev => [
      ...prev,
      { text: response.text, type: response.status === 'success' ? 'response' : 'error' }
    ]);
  };

  return (
    <DashboardContext.Provider value={{
      currentView,
      setCurrentView,
      agents,
      workflows,
      tasks,
      notifications,
      memories,
      reports,
      voiceLogs,
      analyticsData,
      systemMetrics,
      searchQuery,
      setSearchQuery,
      isConsoleOpen,
      setIsConsoleOpen,
      terminalHistory,
      executeTerminalCommand,
      createAgent,
      updateAgentStatus,
      deleteAgent,
      createWorkflow,
      runWorkflow,
      updateWorkflowStatus,
      deleteWorkflow,
      createTask,
      updateTaskStatus,
      deleteTask,
      markNotifRead,
      clearAllNotifications,
      createMemory,
      createReport,
      runVoiceCommand,
      loadData
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);
