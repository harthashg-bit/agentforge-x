import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import WorkflowCard from './WorkflowCard';
import GlowButton from '../common/GlowButton';
import GlassCard from '../common/GlassCard';
import { useWorkflows } from '../../hooks/useWorkflows';
import { Plus, X, GitPullRequest, Sliders } from 'lucide-react';

export const WorkflowAutomationHub = () => {
  const { workflows, createWorkflow, runWorkflow, updateWorkflowStatus, deleteWorkflow } = useWorkflows();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [trigger, setTrigger] = useState('On Git Push');
  const [actionsStr, setActionsStr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const actions = actionsStr
      .split(',')
      .map((a) => a.trim())
      .filter((a) => a !== '');

    await createWorkflow({
      name: name.trim(),
      trigger,
      actions: actions.length > 0 ? actions : ['Trigger action pipeline']
    });

    setName('');
    setTrigger('On Git Push');
    setActionsStr('');
    setIsModalOpen(false);
  };

  // Aggregated analytics metrics
  const totalWorkflows = workflows.length;
  const runningWorkflows = workflows.filter(w => w.status === 'Running').length;
  const avgSuccessRate = Math.round(workflows.reduce((acc, w) => acc + w.success_rate, 0) / (totalWorkflows || 1));
  const totalTriggerCount = workflows.reduce((acc, w) => acc + w.runs_count, 0);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Workflow Automation Hub"
        subtitle="Orchestrate multi-agent autonomous routines and execution flows"
        telemetry={`RUNNING CHANNELS: ${runningWorkflows}/${totalWorkflows}`}
        action={
          <GlowButton 
            variant="purple" 
            icon={Plus}
            onClick={() => setIsModalOpen(true)}
          >
            Create Workflow
          </GlowButton>
        }
      />

      {/* Grid of Automation Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <GlassCard glowColor="purple" className="flex items-center gap-4">
          <div className="p-3 bg-brand-purple/10 border border-brand-purple/30 rounded-lg text-brand-purple">
            <GitPullRequest className="w-6 h-6" />
          </div>
          <div>
            <span className="telemetry-txt block text-[9px] text-slate-500">Automation Trigger Count</span>
            <h4 className="text-xl font-bold font-mono text-white">{totalTriggerCount} runs</h4>
          </div>
        </GlassCard>

        <GlassCard glowColor="green" className="flex items-center gap-4">
          <div className="p-3 bg-brand-green/10 border border-brand-green/30 rounded-lg text-brand-green">
            <Sliders className="w-6 h-6" />
          </div>
          <div>
            <span className="telemetry-txt block text-[9px] text-slate-500">Global Success Rate</span>
            <h4 className="text-xl font-bold font-mono text-brand-green">{avgSuccessRate}% ACC</h4>
          </div>
        </GlassCard>

        <GlassCard glowColor="cyan" className="p-4 flex flex-col justify-center">
          <span className="telemetry-txt block text-[9px] text-slate-500 mb-1">Workflow Builder Preview</span>
          <div className="text-[10px] text-slate-400 font-mono flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-brand-cyan animate-ping" />
            <span>Canvas Online. Telemetry connected.</span>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Workflows List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {workflows.map((wf) => (
              <WorkflowCard
                key={wf.id}
                workflow={wf}
                onRun={() => runWorkflow(wf.id)}
                onToggleStatus={() => {
                  const targetStatus = wf.status === 'Paused' ? 'Active' : 'Paused';
                  updateWorkflowStatus(wf.id, targetStatus);
                }}
                onDelete={() => deleteWorkflow(wf.id)}
              />
            ))}
          </div>
        </div>

        {/* Visual Builder Preview Widget */}
        <div className="lg:col-span-1">
          <GlassCard glowColor="cyan" className="h-full flex flex-col">
            <div className="border-b border-cyber-light/45 pb-3 mb-4">
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                Visual Flow Designer (Telemetry View)
              </h4>
              <span className="telemetry-txt block text-[8px] text-slate-500">Interactive Node Relational Mapping</span>
            </div>

            <div className="flex-1 min-h-[300px] border border-cyber-light/35 bg-cyber-black/75 rounded-lg relative p-4 flex flex-col justify-between overflow-hidden">
              {/* SVG Background Connections */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-45">
                <path d="M 50,75 L 200,75 L 200,225 L 350,225" fill="none" stroke="#00F5D4" strokeWidth="1.5" strokeDasharray="4 4" />
                <path d="M 50,75 L 200,75 L 200,150 L 350,150" fill="none" stroke="#B026FF" strokeWidth="1" />
              </svg>

              {/* Node 1: Trigger */}
              <div className="z-10 bg-cyber-dark border border-brand-cyan/60 rounded p-2 w-32 shadow-neon-cyan/5">
                <span className="telemetry-txt block text-[7px] text-brand-cyan">Trigger Point</span>
                <span className="text-[10px] font-mono text-white font-semibold">Web Hook Received</span>
              </div>

              {/* Node 2: Router */}
              <div className="z-10 bg-cyber-dark border border-brand-purple/60 rounded p-2 w-32 shadow-neon-purple/5 self-center">
                <span className="telemetry-txt block text-[7px] text-brand-purple">Decision Triage</span>
                <span className="text-[10px] font-mono text-white font-semibold">Triage Support Agent</span>
              </div>

              {/* Node 3: Execution Output */}
              <div className="z-10 bg-cyber-dark border border-cyber-light rounded p-2 w-32 self-end">
                <span className="telemetry-txt block text-[7px] text-slate-500">Resolved Hook</span>
                <span className="text-[10px] font-mono text-slate-300 font-semibold">Post Slack Alert</span>
              </div>

              <div className="mt-4 pt-3 border-t border-cyber-light/20 text-center">
                <span className="text-[10px] font-mono text-slate-500 block">
                  Select a workflow card to overlay its active routes.
                </span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Creation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-cyber-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md animate-glow-pulse rounded-xl overflow-hidden">
            <GlassCard glowColor="purple" hoverGlow={false} className="border-brand-purple/60 p-6 relative">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-4 border-b border-cyber-light/45 pb-3">
                <GitPullRequest className="w-5 h-5 text-brand-purple" />
                <h3 className="text-lg font-bold font-mono text-white uppercase">Create Automation Blueprint</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Workflow Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Daily Data Extraction Pipeline"
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/35 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Pipeline Trigger Event</label>
                  <input
                    type="text"
                    required
                    value={trigger}
                    onChange={(e) => setTrigger(e.target.value)}
                    placeholder="e.g. Daily Cron (12:00 AM)"
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/35 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-0.5 uppercase">Execution Steps</label>
                  <span className="text-[9px] text-slate-500 font-mono block mb-1.5">
                    Separate actions with commas (e.g. Scrape profiles, Send Slack alert)
                  </span>
                  <input
                    type="text"
                    required
                    value={actionsStr}
                    onChange={(e) => setActionsStr(e.target.value)}
                    placeholder="e.g. Query DB, Compile summary, Email Report"
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/35 font-mono"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-cyber-light/35">
                  <GlowButton variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                    Abort
                  </GlowButton>
                  <GlowButton variant="purple" size="sm" type="submit">
                    Initialize Blueprint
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

export default WorkflowAutomationHub;
