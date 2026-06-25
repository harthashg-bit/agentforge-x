import React, { useState, useEffect, useRef } from 'react';
import GlassCard from '../common/GlassCard';
import SectionHeader from '../common/SectionHeader';
import GlowButton from '../common/GlowButton';
import { useDashboard } from '../../context/DashboardContext';
import { Terminal, Send, Play, Cpu, FileText, CheckCircle, Database } from 'lucide-react';

export const AICommandCenter = () => {
  const { terminalHistory, executeTerminalCommand } = useDashboard();
  const [inputVal, setInputVal] = useState('');
  const terminalEndRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const cmd = inputVal;
    setInputVal('');
    await executeTerminalCommand(cmd);
  };

  const executeQuickAction = async (cmdString) => {
    await executeTerminalCommand(cmdString);
  };

  // Scroll to bottom of terminal whenever history updates
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalHistory]);

  const getLineStyle = (type) => {
    switch (type) {
      case 'command':
        return 'text-brand-cyan font-bold';
      case 'response':
        return 'text-slate-200';
      case 'error':
        return 'text-rose-400 font-bold';
      case 'prompt':
        return 'text-brand-purple';
      case 'info':
      default:
        return 'text-slate-500';
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="AI Command Center"
        subtitle="Futuristic terminal console and direct agent speech commands override"
        telemetry="GRID INTERACTIVE SHELL: ONLINE"
      />

      {/* Quick Action Shortcuts Panel */}
      <GlassCard glowColor="cyan" className="p-4">
        <span className="telemetry-txt block text-[9px] text-slate-500 mb-3">Quick Automation Overrides</span>
        <div className="flex flex-wrap gap-3">
          <GlowButton
            variant="cyan"
            size="sm"
            icon={FileText}
            onClick={() => executeQuickAction('Generate Monthly Report')}
          >
            Generate Report
          </GlowButton>
          <GlowButton
            variant="blue"
            size="sm"
            icon={CheckCircle}
            onClick={() => executeQuickAction('/complete task Optimize database')}
          >
            Summarize Data
          </GlowButton>
          <GlowButton
            variant="purple"
            size="sm"
            icon={Play}
            onClick={() => executeQuickAction('/run workflow wf-1')}
          >
            Execute CI/CD Workflow
          </GlowButton>
          <GlowButton
            variant="green"
            size="sm"
            icon={Cpu}
            onClick={() => executeQuickAction('/create agent Oracle-AI Research')}
          >
            Launch Oracle Agent
          </GlowButton>
        </div>
      </GlassCard>

      {/* Futuristic Terminal Glass Panel */}
      <GlassCard glowColor="purple" className="flex flex-col h-[500px] border-brand-purple/45">
        {/* Console Header */}
        <div className="flex items-center justify-between border-b border-cyber-light/45 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-brand-purple" />
            <span className="text-sm font-bold font-mono text-white">FORGE_SHELL v4.12 // TTY0</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-brand-green/80" />
          </div>
        </div>

        {/* Scrollable logs */}
        <div className="flex-1 overflow-y-auto pr-2 mb-4 font-mono text-xs space-y-2.5 bg-cyber-black/75 rounded-lg p-4 border border-cyber-light/20 relative scanlines shadow-inner">
          {terminalHistory.map((line, idx) => (
            <div key={idx} className="whitespace-pre-wrap leading-relaxed">
              {line.text.startsWith('>') ? (
                <span>
                  <span className="text-brand-purple mr-1.5">root@forge-x:~#</span>
                  <span className={getLineStyle(line.type)}>{line.text.slice(2)}</span>
                </span>
              ) : (
                <span className={getLineStyle(line.type)}>{line.text}</span>
              )}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Input prompt line */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="flex-1 bg-cyber-black border border-cyber-light/85 focus-within:border-brand-purple/70 rounded-xl px-4 py-3 flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)]">
            <span className="text-brand-purple font-mono font-bold text-sm">root@forge-x:~#</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Deploy agents, trigger workflows, or write prompts (e.g. /run workflow wf-1)..."
              className="flex-1 bg-transparent border-none outline-none text-white text-sm font-mono placeholder-slate-500 focus:ring-0 focus:ring-offset-0"
            />
            {/* Blinking Cursor Indicator */}
            <span className="w-2 h-4 bg-brand-cyan animate-pulse shadow-[0_0_5px_#00F5D4]" />
          </div>
          <GlowButton variant="purple" type="submit" icon={Send} className="px-5">
            Submit
          </GlowButton>
        </form>
      </GlassCard>
    </div>
  );
};

export default AICommandCenter;
