import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import TaskCard from './TaskCard';
import GlowButton from '../common/GlowButton';
import GlassCard from '../common/GlassCard';
import { useTasks } from '../../hooks/useTasks';
import { useAgents } from '../../hooks/useAgents';
import { Plus, X, ListTodo, ClipboardCopy } from 'lucide-react';

export const TaskManagementBoard = () => {
  const { tasks, createTask, updateTaskStatus, deleteTask } = useTasks();
  const { agents } = useAgents();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [assignedAgent, setAssignedAgent] = useState('');
  const [dueDate, setDueDate] = useState('');

  // Drag and Drop implementation
  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('text/plain', taskId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (e, targetColumn) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      await updateTaskStatus(taskId, targetColumn);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await createTask({
      title: title.trim(),
      priority,
      status: 'Pending',
      assigned_agent: assignedAgent || (agents[0]?.name || 'Apex-Coder'),
      due_date: dueDate || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0]
    });

    setTitle('');
    setPriority('Medium');
    setAssignedAgent('');
    setDueDate('');
    setIsModalOpen(false);
  };

  const columns = [
    { key: 'Pending', label: 'Pending Routine' },
    { key: 'In Progress', label: 'In Progress (Active Swarms)' },
    { key: 'Completed', label: 'Completed Jobs' }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Task Management Board"
        subtitle="Kanban orchestration board for tracking agent sub-routines"
        telemetry={`UNRESOLVED TASKS: ${tasks.filter(t => t.status !== 'Completed').length}`}
        action={
          <GlowButton
            variant="cyan"
            icon={Plus}
            onClick={() => setIsModalOpen(true)}
          >
            Dispatch Task
          </GlowButton>
        }
      />

      {/* Kanban Board Columns layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.key);
          return (
            <div
              key={col.key}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.key)}
              className="flex flex-col h-full min-h-[500px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between border-b border-cyber-light/45 pb-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${
                    col.key === 'Pending' ? 'bg-brand-blue shadow-[0_0_6px_#3B82F6]' :
                    col.key === 'In Progress' ? 'bg-brand-cyan shadow-[0_0_6px_#00F5D4]' :
                    'bg-brand-green shadow-[0_0_6px_#22C55E]'
                  }`} />
                  <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                    {col.label}
                  </h4>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-cyber-light/30 border border-cyber-light/45 font-mono text-[9px] text-slate-400">
                  {colTasks.length}
                </span>
              </div>

              {/* Column Body - Tasks List */}
              <div className="flex-1 space-y-3 bg-cyber-dark/35 border border-cyber-light/15 rounded-xl p-3.5 min-h-[450px] overflow-y-auto">
                {colTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onDragStart={handleDragStart}
                    onDelete={deleteTask}
                  />
                ))}

                {colTasks.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-48 text-center text-slate-500 font-mono text-[10px] border border-dashed border-cyber-light/30 rounded-xl">
                    <ClipboardCopy className="w-6 h-6 mb-2 opacity-30" />
                    Drop jobs here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Creation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-cyber-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md animate-glow-pulse rounded-xl overflow-hidden">
            <GlassCard glowColor="cyan" hoverGlow={false} className="border-brand-cyan/60 p-6 relative">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-4 border-b border-cyber-light/45 pb-3">
                <ListTodo className="w-5 h-5 text-brand-cyan" />
                <h3 className="text-lg font-bold font-mono text-white uppercase">Dispatch Cognitive Task</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Task Title</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Scrape and analyze lead targets"
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/35 font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Priority</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-brand-cyan font-mono"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Assign Agent</label>
                    <select
                      value={assignedAgent}
                      onChange={(e) => setAssignedAgent(e.target.value)}
                      className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-brand-cyan font-mono"
                    >
                      <option value="">Select Agent</option>
                      {agents.map((ag) => (
                        <option key={ag.id} value={ag.name}>{ag.name} ({ag.type})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-brand-cyan font-mono"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-cyber-light/35">
                  <GlowButton variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                    Abort
                  </GlowButton>
                  <GlowButton variant="cyan" size="sm" type="submit">
                    Dispatch
                  </GlowButton>
                </div>
              </form>
            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManagementBoard;
