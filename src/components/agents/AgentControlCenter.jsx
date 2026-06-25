import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import AgentCard from './AgentCard';
import GlowButton from '../common/GlowButton';
import GlassCard from '../common/GlassCard';
import { useAgents } from '../../hooks/useAgents';
import { Plus, X, Cpu } from 'lucide-react';

export const AgentControlCenter = () => {
  const { agents, createAgent, updateAgentStatus, deleteAgent } = useAgents();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [type, setType] = useState('Coding');
  const [status, setStatus] = useState('Running');
  const [performance, setPerformance] = useState(98);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    await createAgent({
      name: name.trim(),
      type,
      status,
      performance: parseInt(performance)
    });

    setName('');
    setType('Coding');
    setStatus('Running');
    setPerformance(98);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="AI Agent Control Center"
        subtitle="Operational diagnostics and compilation grids for specialized nodes"
        telemetry={`ACTIVE AGENTS: ${agents.filter(a => a.status === 'Running').length}/${agents.length}`}
        action={
          <GlowButton 
            variant="cyan" 
            icon={Plus}
            onClick={() => setIsModalOpen(true)}
          >
            Deploy Agent
          </GlowButton>
        }
      />

      {/* Grid of Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <AgentCard
            key={agent.id}
            agent={agent}
            onStart={() => updateAgentStatus(agent.id, 'Running')}
            onPause={() => updateAgentStatus(agent.id, 'Paused')}
            onStop={() => updateAgentStatus(agent.id, 'Idle')}
            onDelete={() => deleteAgent(agent.id)}
          />
        ))}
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
                <Cpu className="w-5 h-5 text-brand-cyan" />
                <h3 className="text-lg font-bold font-mono text-white uppercase">Deploy Cognitive Node</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Node Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Oracle-Query"
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/35 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Core Class / Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-brand-cyan font-mono"
                  >
                    <option value="Coding">Coding & Logic compiler</option>
                    <option value="Research">Research & Market Intelligence</option>
                    <option value="Sales">Sales Prospecting & Outreach</option>
                    <option value="Support">Support Triage & Sentiment</option>
                    <option value="Marketing">Marketing Promotion</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Startup Mode</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-brand-cyan font-mono"
                    >
                      <option value="Running">Running</option>
                      <option value="Paused">Paused</option>
                      <option value="Idle">Idle</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Initial Health</label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={performance}
                      onChange={(e) => setPerformance(e.target.value)}
                      className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-brand-cyan font-mono"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-cyber-light/35">
                  <GlowButton variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                    Abort
                  </GlowButton>
                  <GlowButton variant="cyan" size="sm" type="submit">
                    Initialize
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

export default AgentControlCenter;
