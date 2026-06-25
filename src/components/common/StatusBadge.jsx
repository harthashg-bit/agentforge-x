import React from 'react';

export const StatusBadge = ({ 
  status, // 'Running', 'Paused', 'Idle', 'Error', or severities: 'info', 'success', 'warning', 'critical'
  className = '' 
}) => {
  const getBadgeStyle = () => {
    const val = String(status).toLowerCase();
    
    switch (val) {
      // Agent Statuses
      case 'running':
      case 'success':
        return 'bg-brand-green/10 border-brand-green/40 text-brand-green shadow-[0_0_8px_rgba(34,197,94,0.15)]';
      case 'paused':
      case 'warning':
        return 'bg-amber-500/10 border-amber-500/40 text-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.15)]';
      case 'error':
      case 'critical':
        return 'bg-rose-500/10 border-rose-500/40 text-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.15)]';
      case 'idle':
      case 'info':
        return 'bg-brand-blue/10 border-brand-blue/40 text-brand-blue shadow-[0_0_8px_rgba(59,130,246,0.15)]';
      case 'active':
        return 'bg-brand-cyan/10 border-brand-cyan/40 text-brand-cyan shadow-[0_0_8px_rgba(0,245,212,0.15)]';
      default:
        return 'bg-cyber-light/40 border-cyber-light text-slate-300';
    }
  };

  const getPulseDot = () => {
    const val = String(status).toLowerCase();
    switch (val) {
      case 'running':
      case 'success':
        return 'bg-brand-green';
      case 'paused':
      case 'warning':
        return 'bg-amber-400';
      case 'error':
      case 'critical':
        return 'bg-rose-400';
      case 'idle':
      case 'info':
        return 'bg-brand-blue';
      case 'active':
        return 'bg-brand-cyan';
      default:
        return 'bg-slate-400';
    }
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border ${getBadgeStyle()} ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${getPulseDot()}`} />
      {status}
    </span>
  );
};

export default StatusBadge;
