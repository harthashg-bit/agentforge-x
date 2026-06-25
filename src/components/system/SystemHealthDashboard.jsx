import React, { useEffect, useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import GlassCard from '../common/GlassCard';
import { useAnalytics } from '../../hooks/useAnalytics';
import { Server, Activity, ShieldCheck, Wifi, Clock, Cpu } from 'lucide-react';

export const SystemHealthDashboard = () => {
  const { systemMetrics } = useAnalytics();
  const [networkLog, setNetworkLog] = useState([
    { service: "RAG Gateway", status: "Active", ping: "45ms", time: "Just now" },
    { service: "Supabase DB Core", status: "Active", ping: "8ms", time: "Just now" },
    { service: "OpenAI Proxy Server", status: "Active", ping: "210ms", time: "2s ago" },
    { service: "Speech Core v2", status: "Active", ping: "90ms", time: "5s ago" }
  ]);

  // SVG Circular Gauge Helper
  const CircularGauge = ({ value = 0, label, color = '#00F5D4', glowShadow = 'rgba(0,245,212,0.4)' }) => {
    const radius = 40;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (value / 100) * circ;

    return (
      <div className="flex flex-col items-center p-4 bg-cyber-black/45 border border-cyber-light/35 rounded-xl">
        <div className="relative w-24 h-24 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background Track Circle */}
            <circle
              cx="48"
              cy="48"
              r={radius}
              className="stroke-cyber-light/20 fill-none"
              strokeWidth="5"
            />
            {/* Value Circle */}
            <circle
              cx="48"
              cy="48"
              r={radius}
              className="fill-none transition-all duration-500 ease-out"
              stroke={color}
              strokeWidth="6"
              strokeDasharray={circ}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{
                filter: `drop-shadow(0 0 5px ${glowShadow})`
              }}
            />
          </svg>
          {/* Centered value text */}
          <div className="absolute text-center">
            <span className="text-xl font-extrabold font-mono text-white leading-none">{value}%</span>
            <span className="telemetry-txt block text-[7px] text-slate-500 mt-0.5">LOAD</span>
          </div>
        </div>
        <span className="telemetry-txt text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-3">
          {label}
        </span>
      </div>
    );
  };

  // Simulate network logs changing occasionally
  useEffect(() => {
    const timer = setInterval(() => {
      setNetworkLog(prev => {
        const copy = [...prev];
        const randomIdx = Math.floor(Math.random() * copy.length);
        const lat = Math.floor(Math.random() * 50) + (randomIdx === 2 ? 180 : 15);
        copy[randomIdx].ping = `${lat}ms`;
        copy[randomIdx].time = "Just now";
        return copy;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="System Health Telemetry"
        subtitle="Real-time monitoring of local CPU cores, RAM nodes, and AI network latencies"
        telemetry={`SYS PING: ${systemMetrics.apiLatency}ms`}
      />

      {/* SVG Progress Rings/Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <CircularGauge 
          value={systemMetrics.cpu || 42} 
          label="CPU Core Load" 
          color="#00F5D4" // cyan
          glowShadow="rgba(0, 245, 212, 0.4)"
        />
        <CircularGauge 
          value={systemMetrics.memory || 65} 
          label="Memory Registry" 
          color="#3B82F6" // blue
          glowShadow="rgba(59, 130, 246, 0.4)"
        />
        <CircularGauge 
          value={systemMetrics.aiUtilization || 82} 
          label="AI Core Load" 
          color="#B026FF" // purple
          glowShadow="rgba(176, 38, 255, 0.4)"
        />
        <CircularGauge 
          value={systemMetrics.networkHealth || 99} 
          label="Network Node Health" 
          color="#22C55E" // green
          glowShadow="rgba(34, 197, 94, 0.4)"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Live Telemetry Metrics */}
        <div className="lg:col-span-1">
          <GlassCard glowColor="cyan" className="h-full flex flex-col justify-between">
            <div className="border-b border-cyber-light/45 pb-3 mb-4">
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center gap-1.5">
                <Server className="w-4 h-4 text-brand-cyan" />
                Cluster Telemetry
              </h4>
            </div>

            <div className="space-y-4 font-mono text-xs text-slate-400">
              <div className="flex justify-between items-center border-b border-cyber-light/15 pb-2">
                <span>Kernel Uptime</span>
                <span className="text-white font-bold">{systemMetrics.uptime || '142h 35m 12s'}</span>
              </div>
              <div className="flex justify-between items-center border-b border-cyber-light/15 pb-2">
                <span>API Latency</span>
                <span className="text-brand-green font-bold flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5" />
                  {systemMetrics.apiLatency} ms
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-cyber-light/15 pb-2">
                <span>Core Temperature</span>
                <span className="text-white font-bold">48.2°C (STABLE)</span>
              </div>
              <div className="flex justify-between items-center border-b border-cyber-light/15 pb-2">
                <span>Security Shield</span>
                <span className="text-brand-cyan font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  ENABLED
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Network Node</span>
                <span className="text-white font-bold flex items-center gap-1">
                  <Wifi className="w-3.5 h-3.5 text-brand-cyan" />
                  Region us-central1
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-cyber-light/20 text-center">
              <span className="text-[9px] text-slate-500 font-mono">
                System telemetry refreshes every 4000ms.
              </span>
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Active Network Listeners */}
        <div className="lg:col-span-2">
          <GlassCard glowColor="purple" className="h-full flex flex-col justify-between">
            <div className="border-b border-cyber-light/45 pb-3 mb-4">
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                Active Node Connections & Ping Rates
              </h4>
            </div>

            <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px] pr-1">
              {networkLog.map((log, idx) => (
                <div 
                  key={idx} 
                  className="p-3 bg-cyber-black/75 border border-cyber-light/40 rounded-lg flex items-center justify-between font-mono text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse shadow-[0_0_5px_#22C55E]" />
                    <div>
                      <h5 className="text-white font-bold text-xs">{log.service}</h5>
                      <span className="text-[9px] text-slate-550 block">{log.time}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="telemetry-txt block text-[8px] text-slate-500">Latency</span>
                      <span className={`font-bold ${log.ping.replace('ms', '') > 150 ? 'text-amber-400' : 'text-brand-green'}`}>
                        {log.ping}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-cyber-light/45 text-[9px] text-brand-cyan border border-cyber-light">
                      {log.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default SystemHealthDashboard;
