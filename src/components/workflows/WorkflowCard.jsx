import React from 'react';
import GlassCard from '../common/GlassCard';
import StatusBadge from '../common/StatusBadge';
import { Play, Pause, Trash2, ArrowRight } from 'lucide-react';

export const WorkflowCard = ({ 
  workflow, 
  onRun, 
  onToggleStatus, 
  onDelete 
}) => {
  const isRunning = workflow.status === 'Running';
  
  const getGlowColor = () => {
    switch (workflow.status) {
      case 'Running': return 'cyan';
      case 'Active': return 'green';
      case 'Paused': return 'purple';
      case 'Error': return 'none';
      case 'Idle':
      default:
        return 'blue';
    }
  };

  return (
    <GlassCard 
      glowColor={getGlowColor()}
      className={`relative overflow-hidden ${isRunning ? 'animate-glow-pulse border-brand-cyan/60' : ''}`}
    >
      {/* Real-time scanning grid overlay if running */}
      {isRunning && (
        <div className="absolute inset-0 bg-gradient-to-b from-brand-cyan/5 to-transparent animate-scanline pointer-events-none" />
      )}

      {/* Header Info */}
      <div className="flex justify-between items-start mb-4 gap-2">
        <div>
          <h4 className="text-sm font-bold font-mono text-white mb-0.5">{workflow.name}</h4>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
            <span>Trigger:</span>
            <span className="text-brand-cyan font-semibold">{workflow.trigger}</span>
          </div>
        </div>
        <StatusBadge status={workflow.status} />
      </div>

      {/* Visual Workflow Node Diagram */}
      <div className="bg-cyber-black/55 border border-cyber-light/45 rounded-lg p-3 mb-4">
        <span className="telemetry-txt block text-[8px] text-slate-500 mb-2">Execution Flow Pipeline</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {workflow.actions.map((action, idx) => (
            <React.Fragment key={idx}>
              <div 
                className={`px-2 py-1 rounded text-[10px] font-mono border ${
                  isRunning && idx === 0 // Mock current executing action
                    ? 'bg-brand-cyan/10 border-brand-cyan text-brand-cyan animate-pulse'
                    : 'bg-cyber-light/20 border-cyber-light/40 text-slate-350'
                }`}
              >
                {action}
              </div>
              {idx < workflow.actions.length - 1 && (
                <ArrowRight className={`w-3 h-3 ${isRunning ? 'text-brand-cyan animate-pulse' : 'text-slate-600'}`} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* KPI Info: Success Rate & Run Count */}
      <div className="grid grid-cols-2 gap-4 border-t border-cyber-light/20 pt-3 mb-4">
        <div>
          <span className="telemetry-txt block text-[8px] text-slate-500">Success Rate</span>
          <span className="text-xs font-mono text-brand-green font-bold">
            {workflow.success_rate}%
          </span>
        </div>
        <div>
          <span className="telemetry-txt block text-[8px] text-slate-500">Total Run Count</span>
          <span className="text-xs font-mono text-white font-bold">
            {workflow.runs_count} executions
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between border-t border-cyber-light/20 pt-3">
        <div className="flex gap-2">
          <button
            onClick={onRun}
            disabled={isRunning}
            className={`p-1.5 rounded bg-cyber-light/40 border border-cyber-light text-brand-cyan transition-all ${
              isRunning 
                ? 'opacity-40 cursor-not-allowed' 
                : 'hover:bg-brand-cyan/15 hover:border-brand-cyan/60 cursor-pointer'
            }`}
            title="Execute Workflow Route"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
          </button>

          <button
            onClick={onToggleStatus}
            className="p-1.5 rounded bg-cyber-light/40 border border-cyber-light text-slate-400 hover:bg-slate-300/10 hover:border-slate-500 transition-all cursor-pointer"
            title={workflow.status === 'Paused' ? 'Resume Workflow' : 'Pause Workflow'}
          >
            {workflow.status === 'Paused' ? (
              <Play className="w-3.5 h-3.5 text-brand-green" />
            ) : (
              <Pause className="w-3.5 h-3.5 text-amber-400" />
            )}
          </button>
        </div>

        <button
          onClick={onDelete}
          className="p-1.5 rounded bg-cyber-light/40 border border-cyber-light text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/60 transition-all cursor-pointer"
          title="Delete Workflow Blueprint"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </GlassCard>
  );
};

export default WorkflowCard;
