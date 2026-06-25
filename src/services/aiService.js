// AI Service & Command Router for AgentForge X
// Simulates LLM execution times, tokens, and executes natural language terminal commands.

import { isConfigured } from './supabaseClient';
import { initialAgents, initialWorkflows, initialTasks, initialMemoryRecords } from '../data/mockData';

// Helper to get or set local storage
const getStorageItem = (key, defaultData) => {
  const item = localStorage.getItem(key);
  if (!item) {
    localStorage.setItem(key, JSON.stringify(defaultData));
    return defaultData;
  }
  return JSON.parse(item);
};

const setStorageItem = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const aiService = {
  /**
   * Process incoming command line inputs
   * @param {string} text The chat input or command
   * @param {Object} handlers Callbacks to refresh state in the UI
   */
  async processCommand(text, handlers = {}) {
    const trimmed = text.trim();
    
    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Handle slash commands
    if (trimmed.startsWith('/')) {
      const parts = trimmed.split(' ');
      const command = parts[0].toLowerCase();
      const args = parts.slice(1);

      switch (command) {
        case '/create': {
          // Syntax: /create agent [Name] [Type]
          if (args[0]?.toLowerCase() === 'agent') {
            const name = args[1] || 'Agent-' + Math.floor(Math.random() * 100);
            const type = args[2] || 'Coding';
            
            // Mutate state
            const agents = getStorageItem('afx_agents', initialAgents);
            const newAgent = {
              id: 'agent-' + Date.now(),
              name,
              type: type.charAt(0).toUpperCase() + type.slice(1),
              status: 'Running',
              performance: 100,
              avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${name}`,
              last_activity: 'Active just now',
              interactions: 0,
              error_rate: 0.0
            };
            setStorageItem('afx_agents', [...agents, newAgent]);

            // Add notification
            const notifications = getStorageItem('afx_notifications', []);
            const newNotif = {
              id: 'notif-' + Date.now(),
              title: `Agent Created via Terminal`,
              message: `AI Agent '${name}' (${type}) has been compiled and is running.`,
              type: 'agent',
              severity: 'success',
              read: false,
              timestamp: 'Just now'
            };
            setStorageItem('afx_notifications', [newNotif, ...notifications]);

            // Reload UI state
            if (handlers.onAgentsChange) handlers.onAgentsChange();
            if (handlers.onNotificationsChange) handlers.onNotificationsChange();

            return {
              text: `[SYSTEM] Successfully compiled and deployed Agent: **${name}** (${type}). Telemetry stream initialized.`,
              tokens: 42,
              status: 'success'
            };
          }
          return {
            text: `[ERROR] Unknown creation entity. Use: \`/create agent [name] [type]\``,
            tokens: 12,
            status: 'failed'
          };
        }

        case '/run': {
          // Syntax: /run workflow [id_or_keyword]
          if (args[0]?.toLowerCase() === 'workflow') {
            const target = args.slice(1).join(' ');
            const workflows = getStorageItem('afx_workflows', initialWorkflows);
            const wfIndex = workflows.findIndex(
              w => w.id === target || w.name.toLowerCase().includes(target.toLowerCase())
            );

            if (wfIndex !== -1) {
              workflows[wfIndex].status = 'Running';
              workflows[wfIndex].runs_count += 1;
              setStorageItem('afx_workflows', workflows);

              // Add notification
              const notifications = getStorageItem('afx_notifications', []);
              const newNotif = {
                id: 'notif-' + Date.now(),
                title: `Workflow Started`,
                message: `Workflow '${workflows[wfIndex].name}' initiated via voice/console commands.`,
                type: 'workflow',
                severity: 'info',
                read: false,
                timestamp: 'Just now'
              };
              setStorageItem('afx_notifications', [newNotif, ...notifications]);

              if (handlers.onWorkflowsChange) handlers.onWorkflowsChange();
              if (handlers.onNotificationsChange) handlers.onNotificationsChange();

              // Trigger transition back to Active after 6 seconds to simulate work completion
              setTimeout(() => {
                const wfs = getStorageItem('afx_workflows', initialWorkflows);
                const idx = wfs.findIndex(w => w.id === workflows[wfIndex].id);
                if (idx !== -1) {
                  wfs[idx].status = 'Active';
                  wfs[idx].success_rate = Math.min(100, Math.max(80, wfs[idx].success_rate + (Math.random() > 0.5 ? 1 : -1)));
                  setStorageItem('afx_workflows', wfs);
                  
                  const activeNotifs = getStorageItem('afx_notifications', []);
                  const completedNotif = {
                    id: 'notif-' + Date.now(),
                    title: `Workflow Success`,
                    message: `Workflow '${wfs[idx].name}' executed successfully. All actions complete.`,
                    type: 'workflow',
                    severity: 'success',
                    read: false,
                    timestamp: 'Just now'
                  };
                  setStorageItem('afx_notifications', [completedNotif, ...activeNotifs]);
                  
                  if (handlers.onWorkflowsChange) handlers.onWorkflowsChange();
                  if (handlers.onNotificationsChange) handlers.onNotificationsChange();
                }
              }, 5000);

              return {
                text: `[SYSTEM] Initiating sequence for workflow: **${workflows[wfIndex].name}**. Monitoring execution steps...`,
                tokens: 38,
                status: 'success'
              };
            }
            return {
              text: `[ERROR] Workflow target '${target}' not found. Check active workflow IDs.`,
              tokens: 15,
              status: 'failed'
            };
          }
          return {
            text: `[ERROR] Unknown execution target. Use: \`/run workflow [id]\``,
            tokens: 12,
            status: 'failed'
          };
        }

        case '/complete': {
          // Syntax: /complete task [id_or_keyword]
          if (args[0]?.toLowerCase() === 'task') {
            const target = args.slice(1).join(' ');
            const tasks = getStorageItem('afx_tasks', initialTasks);
            const tIndex = tasks.findIndex(
              t => t.id === target || t.title.toLowerCase().includes(target.toLowerCase())
            );

            if (tIndex !== -1) {
              tasks[tIndex].status = 'Completed';
              tasks[tIndex].progress = 100;
              setStorageItem('afx_tasks', tasks);

              // Add notification
              const notifications = getStorageItem('afx_notifications', []);
              const newNotif = {
                id: 'notif-' + Date.now(),
                title: `Task Completed`,
                message: `Task '${tasks[tIndex].title}' marked as completed.`,
                type: 'system',
                severity: 'success',
                read: false,
                timestamp: 'Just now'
              };
              setStorageItem('afx_notifications', [newNotif, ...notifications]);

              if (handlers.onTasksChange) handlers.onTasksChange();
              if (handlers.onNotificationsChange) handlers.onNotificationsChange();

              return {
                text: `[SYSTEM] Completed Task ID: **${tasks[tIndex].id}** ('${tasks[tIndex].title}'). Kanban updated.`,
                tokens: 28,
                status: 'success'
              };
            }
            return {
              text: `[ERROR] Task target '${target}' not found. Check task titles.`,
              tokens: 15,
              status: 'failed'
            };
          }
          return {
            text: `[ERROR] Unknown action. Use: \`/complete task [title_keyword]\``,
            tokens: 12,
            status: 'failed'
          };
        }

        case '/clear': {
          if (args[0]?.toLowerCase() === 'memory') {
            const memoryRecords = getStorageItem('afx_memories', initialMemoryRecords);
            // Just simulate clear by clearing the search results, or actual clear
            return {
              text: `[SYSTEM] Vector indices optimized. Search cache cleared. Total records indexed: **${memoryRecords.length}**.`,
              tokens: 22,
              status: 'success'
            };
          }
          return {
            text: `[ERROR] Unknown clear target. Use: \`/clear memory\``,
            tokens: 10,
            status: 'failed'
          };
        }

        default:
          return {
            text: `[ERROR] Command '${command}' unrecognized. Available terminal controls:\n- \`/create agent [name] [type]\`\n- \`/run workflow [id]\`\n- \`/complete task [title_keyword]\`\n- \`/clear memory\``,
            tokens: 45,
            status: 'failed'
          };
      }
    }

    // General AI Assistant response simulator
    const lowercase = trimmed.toLowerCase();
    let responseText = "";

    if (lowercase.includes("hello") || lowercase.includes("hi")) {
      responseText = "AgentForge X terminal online. Standing by for instructions, Admiral. You can query system status, deploy agents, or prompt autonomous workflows.";
    } else if (lowercase.includes("status") || lowercase.includes("health")) {
      responseText = "System health is stable at 98.4%. CPU usage is nominal at 42%. Active Agent sub-grids are running at peak computational accuracy (99.1%).";
    } else if (lowercase.includes("agent") || lowercase.includes("agents")) {
      responseText = "We have active operational models: Coding (Apex-Coder), Support (Aegis-Sec), and Research (Atlas-Data). Nova-Promo (Marketing) is currently resting on disk cache.";
    } else if (lowercase.includes("workflow") || lowercase.includes("automation")) {
      responseText = "Orchestration grid active. Success rates are averaging 95.75% across standard compilation and database extraction routes. Type `/run workflow [id]` to execute a specific route.";
    } else {
      responseText = `I've analyzed your prompt: "${trimmed}". Initiating background sub-processes. In local simulation mode, I recommend checking our neural Memory Vault or deploying new specialized units to compile this task. Let me know if you would like me to trigger any manual overrides.`;
    }

    return {
      text: responseText,
      tokens: Math.floor(Math.random() * 80) + 40,
      status: 'success'
    };
  }
};
