import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import GlassCard from '../common/GlassCard';
import GlowButton from '../common/GlowButton';
import NotificationItem from './NotificationItem';
import { useNotifications } from '../../hooks/useNotifications';
import { Bell, BellOff, Filter, CheckCircle2 } from 'lucide-react';

export const NotificationCenter = () => {
  const { notifications, markNotifRead, clearAllNotifications } = useNotifications();
  const [filterType, setFilterType] = useState('all');

  const filteredNotifs = notifications.filter(n => {
    if (filterType === 'all') return true;
    return n.type === filterType;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const filters = [
    { key: 'all', label: 'All Feeds' },
    { key: 'system', label: 'System' },
    { key: 'agent', label: 'Agents' },
    { key: 'workflow', label: 'Workflows' },
    { key: 'security', label: 'Security' }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Grid Notification Center"
        subtitle="Real-time telemetric activity logs and security exception reports"
        telemetry={`UNREAD TELEMETRY ALERTS: ${unreadCount}`}
        action={
          <div className="flex gap-2">
            <GlowButton
              variant="outline"
              size="sm"
              icon={BellOff}
              onClick={clearAllNotifications}
              disabled={notifications.length === 0}
            >
              Clear Logs
            </GlowButton>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left column - Filter Panel */}
        <div className="lg:col-span-1 space-y-4">
          <GlassCard glowColor="purple">
            <div className="border-b border-cyber-light/45 pb-2.5 mb-4 flex items-center gap-2">
              <Filter className="w-4 h-4 text-brand-purple" />
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                Telemetry Filters
              </h4>
            </div>

            <div className="flex flex-col gap-2">
              {filters.map((f) => {
                const count = f.key === 'all' 
                  ? notifications.length 
                  : notifications.filter(n => n.type === f.key).length;
                return (
                  <button
                    key={f.key}
                    onClick={() => setFilterType(f.key)}
                    className={`px-3 py-2 rounded-lg text-left font-mono text-xs transition-all flex justify-between items-center ${
                      filterType === f.key
                        ? 'bg-brand-purple/15 border border-brand-purple text-brand-purple'
                        : 'bg-cyber-black/40 border border-cyber-light/40 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>{f.label}</span>
                    <span className="px-1.5 py-0.5 rounded bg-cyber-light/60 text-[9px] text-slate-300 font-semibold">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Right column - Logs feed */}
        <div className="lg:col-span-3">
          <GlassCard glowColor="cyan" className="flex flex-col h-full min-h-[450px]">
            <div className="border-b border-cyber-light/45 pb-3 mb-4 flex justify-between items-center">
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-brand-cyan animate-pulse" />
                Live Notification Pipeline
              </h4>
              <span className="telemetry-txt text-[8px] text-slate-500">Auto-refresh: ON</span>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto max-h-[500px] pr-2">
              {filteredNotifs.map((item) => (
                <NotificationItem
                  key={item.id}
                  item={item}
                  onMarkRead={markNotifRead}
                />
              ))}

              {filteredNotifs.length === 0 && (
                <div className="flex flex-col items-center justify-center h-64 text-slate-500 font-mono text-xs">
                  <CheckCircle2 className="w-8 h-8 text-brand-green opacity-40 mb-2" />
                  All clear. No active alerts in this pipeline.
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;
