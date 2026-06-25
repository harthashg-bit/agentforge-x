import React from 'react';
import GlassCard from '../common/GlassCard';
import { Calendar, User, CheckCircle2 } from 'lucide-react';

export const TaskCard = ({ task, onDragStart, onDelete }) => {
  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'Critical':
        return 'bg-rose-500/10 border-rose-500/30 text-rose-400';
      case 'High':
        return 'bg-amber-500/10 border-amber-500/30 text-amber-400';
      case 'Medium':
        return 'bg-brand-blue/10 border-brand-blue/30 text-brand-blue';
      case 'Low':
      default:
        return 'bg-brand-green/10 border-brand-green/30 text-brand-green';
    }
  };

  const getProgressGlow = (progress) => {
    if (progress === 100) return 'bg-brand-green shadow-[0_0_5px_#22C55E]';
    if (progress > 50) return 'bg-brand-cyan shadow-[0_0_5px_#00F5D4]';
    return 'bg-brand-blue shadow-[0_0_5px_#3B82F6]';
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      className="cursor-grab active:cursor-grabbing hover:scale-[1.01] transition-transform duration-200"
    >
      <GlassCard 
        glowColor={task.priority === 'Critical' ? 'none' : 'cyan'} 
        className={`p-3.5 space-y-3 border ${task.priority === 'Critical' ? 'border-rose-500/40 shadow-[0_0_10px_rgba(244,63,94,0.1)]' : 'border-cyber-light/45'}`}
        hoverGlow={true}
      >
        {/* Title & Priority Badge */}
        <div className="flex justify-between items-start gap-2.5">
          <h5 className="text-xs font-bold font-mono text-white leading-normal flex-1">
            {task.title}
          </h5>
          <span className={`px-2 py-0.5 rounded text-[8px] font-mono border uppercase tracking-wider ${getPriorityStyle(task.priority)}`}>
            {task.priority}
          </span>
        </div>

        {/* Task Details */}
        <div className="flex flex-col gap-1.5 text-[10px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-slate-500" />
            <span>Agent:</span>
            <span className="text-slate-200 font-bold">{task.assigned_agent}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>Due:</span>
            <span className="text-slate-350">{task.due_date}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[9px] font-mono text-slate-500">
            <span>Compilation</span>
            <span className="text-slate-300 font-bold">{task.progress}%</span>
          </div>
          <div className="w-full h-1 bg-cyber-black rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-300 ${getProgressGlow(task.progress)}`}
              style={{ width: `${task.progress}%` }}
            />
          </div>
        </div>

        {/* Delete task option (discreet trash button) */}
        {onDelete && (
          <div className="flex justify-end pt-1">
            <button 
              onClick={() => onDelete(task.id)}
              className="text-[9px] font-mono text-slate-500 hover:text-rose-400 transition-colors"
            >
              [Decommission Task]
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
};

export default TaskCard;
