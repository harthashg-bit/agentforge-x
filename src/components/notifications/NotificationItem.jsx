import React from 'react';
import { AlertCircle, CheckCircle, Info, Flame, Eye } from 'lucide-react';

export const NotificationItem = ({ item, onMarkRead }) => {
  const getIcon = () => {
    switch (item.severity) {
      case 'success':
        return <CheckCircle className="w-4.5 h-4.5 text-brand-green" />;
      case 'warning':
        return <AlertCircle className="w-4.5 h-4.5 text-amber-400" />;
      case 'critical':
        return <Flame className="w-4.5 h-4.5 text-rose-500" />;
      case 'info':
      default:
        return <Info className="w-4.5 h-4.5 text-brand-blue" />;
    }
  };

  const getBorderColor = () => {
    if (!item.read) {
      switch (item.severity) {
        case 'success': return 'border-brand-green/45 bg-brand-green/5';
        case 'warning': return 'border-amber-400/45 bg-amber-400/5';
        case 'critical': return 'border-rose-500/45 bg-rose-500/5 animate-pulse';
        case 'info':
        default:
          return 'border-brand-blue/45 bg-brand-blue/5';
      }
    }
    return 'border-cyber-light/35 bg-cyber-black/25';
  };

  return (
    <div 
      className={`p-3.5 rounded-lg border transition-all flex items-start gap-3 justify-between ${getBorderColor()}`}
    >
      <div className="flex gap-3 items-start flex-1 min-w-0">
        <div className="mt-0.5 shrink-0">
          {getIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h5 className={`text-xs font-bold font-mono ${item.read ? 'text-slate-400' : 'text-white'}`}>
              {item.title}
            </h5>
            <span className="text-[9px] font-mono text-slate-500">({item.type})</span>
          </div>
          <p className={`text-[11px] font-sans mt-0.5 ${item.read ? 'text-slate-555' : 'text-slate-350'} leading-relaxed`}>
            {item.message}
          </p>
          <span className="text-[8px] font-mono text-slate-500 block mt-1.5">{item.timestamp}</span>
        </div>
      </div>

      {!item.read && onMarkRead && (
        <button
          onClick={() => onMarkRead(item.id)}
          className="p-1 rounded bg-cyber-light hover:bg-cyber-gray text-slate-400 hover:text-white transition-colors shrink-0 cursor-pointer"
          title="Mark as sync/read"
        >
          <Eye className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

export default NotificationItem;
