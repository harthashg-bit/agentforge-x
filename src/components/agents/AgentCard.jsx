import React from 'react';
import GlassCard from '../common/GlassCard';
import StatusBadge from '../common/StatusBadge';
import { Play, Pause, Square, Trash2, ShieldAlert } from 'lucide-react';

export const AgentCard = ({ 
  agent, 
  onStart, 
  onPause, 
  onStop, 
  onDelete 
}) => {
  const getGlowColor = () => {
    switch (agent.status) {
      case 'Running': return 'green';
      case 'Paused': return 'purple';
      case 'Error': return 'none'; // Will use red custom styles
      case 'Idle':
      default:
        return 'blue';
    }
  };

  const getPerformanceColor = (perf) => {
    if (perf > 90) return 'bg-brand-green shadow-[0_0_5px_#22C55E]';
    if (perf > 70) return 'bg-brand-blue shadow-[0_0_5px_#3B82F6]';
    if (perf > 50) return 'bg-amber-400 shadow-[0_0_5px_#F59E0B]';
    return 'bg-rose-500 shadow-[0_0_5px_#F43F5E]';
  };

  return (
    <GlassCard 
      glowColor={getGlowColor()}
      className={`relative border-l-4 ${
        agent.status === 'Running' ? 'border-l-brand-green' :
        agent.status === 'Paused' ? 'border-l-brand-purple' :
        agent.status === 'Error' ? 'border-l-rose-500 border-rose-500/30' :
        'border-l-brand-blue'
      } flex flex-col justify-between h-full hover:scale-[1.01] transition-transform`}
    >
      <div>
        {/* Header: Avatar, Name, Status */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <img 
              src={agent.avatar} 
              alt={agent.name} 
              className={`w-12 h-12 rounded-lg bg-cyber-light/40 border border-cyber-light p-1 ${
                agent.status === 'Running' ? 'shadow-[0_0_8px_rgba(34,197,94,0.3)]' : ''
              }`}
            />
            <span className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-cyber-dark ${
              agent.status === 'Running' ? 'bg-brand-green' :
              agent.status === 'Paused' ? 'bg-amber-400' :
              agent.status === 'Error' ? 'bg-rose-500' : 'bg-brand-blue'
            }`} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-white font-mono truncate">{agent.name}</h4>
            <span className="telemetry-txt block text-[9px] text-slate-400">{agent.type} Agent</span>
          </div>
          <div>
            <StatusBadge status={agent.status} />
          </div>
        </div>

        {/* Telemetry Stats: Performance & Last Activity */}
        <div className="space-y-3 mb-5">
          <div>
            <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-1">
              <span>Performance Accuracy</span>
              <span className="text-white font-bold">{agent.performance}%</span>
            </div>
            <div className="w-full h-1.5 bg-cyber-black rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${getPerformanceColor(agent.performance)}`}
                style={{ width: `${agent.performance}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-cyber-light/20 pt-3">
            <div>
              <span className="telemetry-txt block text-[8px] text-slate-500">Interactions</span>
              <span className="text-xs font-mono text-white font-semibold">
                {agent.interactions.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="telemetry-txt block text-[8px] text-slate-500">Error Rate</span>
              <span className="text-xs font-mono text-rose-400 font-semibold">
                {agent.error_rate}%
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
            <span>Last sync:</span>
            <span className="text-slate-400 font-semibold">{agent.last_activity}</span>
          </div>
        </div>
      </div>

      {/* Action panel */}
      <div className="flex items-center justify-between border-t border-cyber-light/20 pt-3 mt-auto">
        <div className="flex gap-2">
          {agent.status !== 'Running' ? (
            <button
              onClick={onStart}
              className="p-1.5 rounded bg-cyber-light/40 border border-cyber-light text-brand-green hover:bg-brand-green/10 hover:border-brand-green/60 transition-all cursor-pointer"
              title="Start Agent"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : (
            <button
              onClick={onPause}
              className="p-1.5 rounded bg-cyber-light/40 border border-cyber-light text-amber-400 hover:bg-amber-400/10 hover:border-amber-400/60 transition-all cursor-pointer"
              title="Pause Agent"
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
            </button>
          )}

          <button
            onClick={onStop}
            disabled={agent.status === 'Idle'}
            className={`p-1.5 rounded bg-cyber-light/40 border border-cyber-light text-slate-400 transition-all ${
              agent.status === 'Idle' 
                ? 'opacity-30 cursor-not-allowed' 
                : 'hover:bg-slate-300/10 hover:border-slate-500 cursor-pointer'
            }`}
            title="Stop/Reset Agent"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
          </button>
        </div>

        <button
          onClick={onDelete}
          className="p-1.5 rounded bg-cyber-light/40 border border-cyber-light text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/60 transition-all cursor-pointer"
          title="Decompile/Delete Agent"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </GlassCard>
  );
};

export default AgentCard;
