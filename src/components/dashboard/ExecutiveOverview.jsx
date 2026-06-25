import React, { useState, useEffect } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Cpu, CheckSquare, Zap, Activity, Award, TrendingUp, Bot, GitBranch, Brain, ArrowUpRight, Sparkles, Shield, Layers } from 'lucide-react';

import heroImg from '../../assets/hero_ai_network_1782366075343.png';
import agentImg from '../../assets/agent_avatar.png';
import workflowImg from '../../assets/workflow_visual_1782366100675.png';
import memoryImg from '../../assets/memory_vault_visual_1782366124862.png';

/* ─── Animated Counter ──────────────────────────────────────────── */
const AnimatedCounter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = parseInt(target.toString().replace(/\D/g, ''), 10);
    if (!end) { setCount(target); return; }
    const duration = 1400;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{typeof target === 'string' && isNaN(parseInt(target)) ? target : count.toLocaleString()}{suffix}</span>;
};

/* ─── KPI Stat Card ─────────────────────────────────────────────── */
const StatCard = ({ title, value, suffix, trend, icon: Icon, from, to, description }) => (
  <div className="relative overflow-hidden rounded-2xl p-5 flex flex-col gap-2 group cursor-pointer"
    style={{ background: `linear-gradient(135deg, ${from}18 0%, ${to}10 100%)`, border: `1px solid ${from}30` }}>
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      style={{ background: `radial-gradient(circle at 50% 0%, ${from}20 0%, transparent 70%)` }} />
    <div className="flex items-center justify-between">
      <div className="p-2 rounded-xl" style={{ background: `${from}20`, border: `1px solid ${from}40` }}>
        <Icon size={18} style={{ color: from }} />
      </div>
      <span className="text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1"
        style={{ background: '#22c55e15', color: '#22c55e', border: '1px solid #22c55e30' }}>
        <ArrowUpRight size={11} />{trend}
      </span>
    </div>
    <div>
      <p className="text-2xl font-bold tracking-tight" style={{ color: from }}>
        <AnimatedCounter target={value} suffix={suffix} />
      </p>
      <p className="text-xs text-slate-400 mt-0.5">{title}</p>
    </div>
    <p className="text-[10px] text-slate-500 border-t border-white/5 pt-2 mt-auto">{description}</p>
  </div>
);

/* ─── Feature Image Card ────────────────────────────────────────── */
const FeatureCard = ({ title, subtitle, img, accent, badge, onClick }) => (
  <div onClick={onClick}
    className="relative overflow-hidden rounded-2xl cursor-pointer group"
    style={{ border: `1px solid ${accent}30`, background: '#0B0B16' }}>
    <div className="relative h-44 overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0" style={{ background: `linear-gradient(to top, #0B0B16 0%, transparent 60%)` }} />
      <span className="absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-1 rounded-full"
        style={{ background: `${accent}25`, color: accent, border: `1px solid ${accent}50`, backdropFilter: 'blur(8px)' }}>
        {badge}
      </span>
    </div>
    <div className="p-4">
      <h3 className="font-semibold text-slate-100 text-sm group-hover:text-white transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{title}</h3>
      <p className="text-xs text-slate-500 mt-1 leading-relaxed">{subtitle}</p>
      <div className="flex items-center gap-1 mt-3 text-xs font-medium" style={{ color: accent }}>
        <span>Explore</span><ArrowUpRight size={12} />
      </div>
    </div>
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
      style={{ boxShadow: `inset 0 0 30px ${accent}10` }} />
  </div>
);

/* ─── Live Activity Row ──────────────────────────────────────────── */
const activities = [
  { color: '#00F5D4', text: 'Agent ARIA-7 completed lead qualification workflow', time: '2s ago' },
  { color: '#B026FF', text: 'Memory Vault indexed 1,240 new knowledge fragments', time: '14s ago' },
  { color: '#3B82F6', text: 'AI Command: /run workflow sales-pipeline-v3 triggered', time: '31s ago' },
  { color: '#22C55E', text: 'Research report "Q2 Market Analysis" generated', time: '1m ago' },
  { color: '#F59E0B', text: 'System health check: All 12 nodes operating at 98.2%', time: '2m ago' },
];

/* ─── Main Component ─────────────────────────────────────────────── */
export const ExecutiveOverview = () => {
  const { agents, workflows, tasks, setCurrentView } = useDashboard();

  const runningAgents = agents.filter(a => a.status === 'Running').length;
  const runningWorkflows = workflows.filter(w => w.status === 'Running').length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;

  return (
    <div className="space-y-6">

      {/* ── Hero Banner ─────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-3xl" style={{ minHeight: 220 }}>
        <img src={heroImg} alt="AgentForge X Neural Network" className="absolute inset-0 w-full h-full object-cover" />
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(100deg, rgba(5,5,10,0.92) 0%, rgba(176,38,255,0.15) 50%, rgba(0,245,212,0.12) 100%)'
        }} />
        {/* Scanline shimmer */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,245,212,0.015) 3px, rgba(0,245,212,0.015) 4px)'
        }} />
        <div className="relative z-10 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" style={{ boxShadow: '0 0 8px #00F5D4' }} />
              <span className="text-xs font-mono text-brand-cyan tracking-widest uppercase">AgentForge X · Operational</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Enterprise AI<br />
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(90deg, #00F5D4, #3B82F6, #B026FF)' }}>
                Command Center
              </span>
            </h1>
            <p className="mt-3 text-slate-400 text-sm max-w-md leading-relaxed">
              Orchestrate intelligent agents, automate workflows, and gain real-time insight across your entire AI operations ecosystem.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-5">
              <button onClick={() => setCurrentView('agents')}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-cyber-black transition-all duration-300 hover:scale-105 active:scale-95"
                style={{ background: 'linear-gradient(135deg, #00F5D4, #3B82F6)', boxShadow: '0 0 20px rgba(0,245,212,0.35)' }}>
                <span className="flex items-center gap-2"><Bot size={14} /> Launch Agents</span>
              </button>
              <button onClick={() => setCurrentView('command')}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-200 border transition-all duration-300 hover:scale-105 hover:border-brand-purple/60"
                style={{ border: '1px solid rgba(176,38,255,0.4)', background: 'rgba(176,38,255,0.08)', backdropFilter: 'blur(12px)' }}>
                <span className="flex items-center gap-2"><Sparkles size={14} /> AI Command</span>
              </button>
            </div>
          </div>
          {/* Live stats badges */}
          <div className="flex flex-col gap-2 shrink-0">
            {[
              { label: 'Agents Online', val: 120 + runningAgents, color: '#00F5D4' },
              { label: 'Workflows Active', val: 310 + runningWorkflows, color: '#B026FF' },
              { label: 'Tasks Done Today', val: 42580 + completedTasks, color: '#22C55E' },
            ].map(({ label, val, color }) => (
              <div key={label} className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
                style={{ background: `${color}10`, border: `1px solid ${color}30`, backdropFilter: 'blur(12px)' }}>
                <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
                <span className="text-xs text-slate-400">{label}</span>
                <span className="text-sm font-bold ml-auto" style={{ color }}>{val.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── KPI Stats Grid ──────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard title="Active Agents" value={120 + runningAgents} trend="+8%" icon={Cpu} from="#00F5D4" to="#3B82F6" description="Running in current grid" />
        <StatCard title="Tasks Completed" value={42580 + completedTasks} trend="+14%" icon={CheckSquare} from="#22C55E" to="#00F5D4" description="Aggregated team tickets" />
        <StatCard title="Automations" value={310 + runningWorkflows} trend="+5%" icon={Zap} from="#B026FF" to="#3B82F6" description="Active workflow channels" />
        <StatCard title="AI Interactions" value="2.4M" trend="+28%" icon={Activity} from="#3B82F6" to="#B026FF" description="Telemetry requests logged" />
        <StatCard title="Productivity" value={94} suffix="%" trend="+2%" icon={Award} from="#F59E0B" to="#EF4444" description="Grid processing speed" />
        <StatCard title="Monthly Growth" value={28} suffix="%" trend="+3%" icon={TrendingUp} from="#00F5D4" to="#B026FF" description="Agent output efficiency" />
      </div>

      {/* ── Feature Image Cards + Activity Feed ─────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">

        {/* Feature Cards */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <FeatureCard
            title="AI Agent Network"
            subtitle="Deploy, monitor and orchestrate 120+ intelligent agents across enterprise pipelines."
            img={agentImg}
            accent="#00F5D4"
            badge="● Live"
            onClick={() => setCurrentView('agents')}
          />
          <FeatureCard
            title="Workflow Automation"
            subtitle="Visual no-code workflow builder with real-time execution telemetry and error recovery."
            img={workflowImg}
            accent="#B026FF"
            badge="310 Active"
            onClick={() => setCurrentView('workflows')}
          />
          <FeatureCard
            title="Memory Vault"
            subtitle="Persistent neural knowledge graphs storing agent context, decisions, and learned patterns."
            img={memoryImg}
            accent="#3B82F6"
            badge="Neural"
            onClick={() => setCurrentView('memory')}
          />
        </div>

        {/* Live Activity Feed */}
        <div className="lg:col-span-1 rounded-2xl p-5 flex flex-col gap-4"
          style={{ background: 'linear-gradient(160deg, #0D0D1F 0%, #0B0B16 100%)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Live Activity</h3>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" style={{ boxShadow: '0 0 6px #00F5D4' }} />
              <span className="text-[10px] text-slate-500 font-mono">STREAMING</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 overflow-hidden">
            {activities.map((a, i) => (
              <div key={i} className="flex gap-2.5 group">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 animate-pulse" style={{ background: a.color, boxShadow: `0 0 5px ${a.color}` }} />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2 group-hover:text-slate-100 transition-colors">{a.text}</p>
                  <p className="text-[10px] text-slate-600 mt-0.5 font-mono">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Platform trust badges */}
          <div className="mt-auto pt-3 border-t border-white/5 grid grid-cols-3 gap-2">
            {[
              { icon: Shield, label: 'SOC 2', color: '#22C55E' },
              { icon: Layers, label: 'Multi-cloud', color: '#3B82F6' },
              { icon: GitBranch, label: 'CI/CD Ready', color: '#B026FF' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-1 p-2 rounded-xl text-center"
                style={{ background: `${color}10`, border: `1px solid ${color}20` }}>
                <Icon size={12} style={{ color }} />
                <span className="text-[9px] text-slate-500">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Colorful Gradient Banner Strip ──────────────────────── */}
      <div className="relative overflow-hidden rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ background: 'linear-gradient(100deg, #0f0524 0%, #0a1628 40%, #041a14 100%)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(176,38,255,0.12) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(0,245,212,0.10) 0%, transparent 50%)'
        }} />
        <div className="relative z-10">
          <h2 className="text-lg font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            <Brain className="inline mr-2 text-brand-purple" size={20} />
            AgentForge X Intelligence Layer
          </h2>
          <p className="text-sm text-slate-400 mt-1">Powered by GPT-4o · Claude 3.5 · Gemini 2.0 · Custom fine-tuned models</p>
        </div>
        <div className="relative z-10 flex items-center gap-4 shrink-0">
          {[
            { label: 'Uptime', val: '99.98%', color: '#22C55E' },
            { label: 'Avg Latency', val: '142ms', color: '#00F5D4' },
            { label: 'API Calls/min', val: '8,420', color: '#B026FF' },
          ].map(({ label, val, color }) => (
            <div key={label} className="text-center">
              <p className="text-lg font-bold" style={{ color }}>{val}</p>
              <p className="text-[10px] text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default ExecutiveOverview;
