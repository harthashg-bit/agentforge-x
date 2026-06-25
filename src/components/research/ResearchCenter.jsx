import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import GlassCard from '../common/GlassCard';
import GlowButton from '../common/GlowButton';
import { useResearch } from '../../hooks/useResearch';
import { FileText, TrendingUp, Sparkles, Plus, CheckCircle, RefreshCw } from 'lucide-react';

export const ResearchCenter = () => {
  const { reports, createReport } = useResearch();
  const [selectedReport, setSelectedReport] = useState(reports[0] || null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Mock research topics
  const trendingTopics = [
    { topic: 'Agentic Exception Healing', growth: '+44%', desc: 'Recursive agent correction mechanisms.' },
    { topic: 'mTLS Edge Security', growth: '+31%', desc: 'Securing multi-agent service nets.' },
    { topic: 'Token Consumption Pricing', growth: '+22%', desc: 'Transitioning seat licenses to usage.' }
  ];

  const handleGenerateResearch = async () => {
    setIsGenerating(true);
    // Simulate generation delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    const titles = [
      "Securing Decentralized Agent Swarms at the Edge",
      "Vector Caching: Lowering Latencies in RAG Implementations",
      "Evaluating Autogen Frameworks under High-Concurrency Loads"
    ];
    const categories = ["Enterprise AI Security", "Vector Storage", "Agent Frameworks"];
    const summaries = [
      "Analysis of securing message communications between agents running on client VM devices.",
      "An optimized strategy for indexing frequently hit memory vectors to slash API tokens by 30%.",
      "Performance benchmarks showing thread limits and lock queues when managing 100+ concurrent agents."
    ];
    const detailsText = "This research addresses resource contention and communication safety. By utilizing local caching schemes and isolating memory contexts with TLS gateways, swarms can operate asynchronously without leakage. Test outputs show a 2.4x throughput boost under synthetic stress scenarios.";

    const index = Math.floor(Math.random() * titles.length);
    const newReport = await createReport({
      title: titles[index],
      category: categories[index],
      summary: summaries[index],
      details: detailsText,
      trend_rate: Math.floor(Math.random() * 25) + 15
    });

    setSelectedReport(newReport);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Enterprise Research Center"
        subtitle="AI intelligence briefings, market insights, and autonomous knowledge generation workspace"
        telemetry="INTEL ENGINE: SYNCED"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Generator & Trending Topics */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Research AI Generator */}
          <GlassCard glowColor="purple" className="relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 text-brand-purple/20 pointer-events-none">
              <Sparkles className="w-16 h-16" />
            </div>

            <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider mb-2">
              Autonomous Intelligence Builder
            </h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed font-sans">
              Prompt the intelligence model to scrape, summarize, and draft a new research brief on trending AI SaaS standards.
            </p>

            <GlowButton
              variant="purple"
              onClick={handleGenerateResearch}
              disabled={isGenerating}
              icon={isGenerating ? RefreshCw : Sparkles}
              className="w-full"
            >
              {isGenerating ? (
                <span className="flex items-center gap-2 font-mono">
                  Compiling Brief...
                </span>
              ) : (
                "Generate Briefing"
              )}
            </GlowButton>
          </GlassCard>

          {/* Trending Topics List */}
          <GlassCard glowColor="cyan">
            <div className="border-b border-cyber-light/45 pb-2 mb-3">
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                Trending AI Concepts
              </h4>
            </div>

            <div className="space-y-3">
              {trendingTopics.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded bg-cyber-black border border-cyber-light/40 flex items-start justify-between gap-3">
                  <div>
                    <h5 className="text-xs font-bold font-mono text-slate-200">{item.topic}</h5>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">{item.desc}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-brand-green font-mono font-bold">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {item.growth}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Briefings list & Selected Briefing viewer */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Briefing Documents list */}
          <GlassCard glowColor="blue" className="flex flex-col h-full">
            <div className="border-b border-cyber-light/45 pb-2.5 mb-3 flex justify-between items-center">
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                Briefing Catalog
              </h4>
              <span className="telemetry-txt text-[9px] text-slate-500">{reports.length} reports</span>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[350px] pr-1 space-y-3">
              {reports.map((rep) => (
                <div
                  key={rep.id}
                  onClick={() => setSelectedReport(rep)}
                  className={`p-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                    selectedReport?.id === rep.id
                      ? 'bg-brand-blue/10 border-brand-blue shadow-[0_0_10px_rgba(59,130,246,0.15)]'
                      : 'bg-cyber-black/45 border-cyber-light/45 hover:border-slate-550'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-1.5">
                    <span className="text-[9px] font-mono text-brand-cyan uppercase bg-cyber-light/50 px-1.5 py-0.5 rounded">
                      {rep.category}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono font-semibold">
                      +{rep.trend_rate}% Trend
                    </span>
                  </div>
                  <h5 className="text-xs font-bold font-mono text-white truncate">{rep.title}</h5>
                  <p className="text-[11px] text-slate-400 font-sans line-clamp-2 mt-1 leading-normal">
                    {rep.summary}
                  </p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Selected Briefing Viewer */}
          <GlassCard glowColor="cyan" className="flex flex-col h-full justify-between">
            {selectedReport ? (
              <div className="space-y-4">
                <div className="border-b border-cyber-light/45 pb-3">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-550 mb-1">
                    <FileText className="w-3.5 h-3.5" />
                    <span>SECURED INTELLIGENCE FILE // CLASSIFIED</span>
                  </div>
                  <h4 className="text-sm font-bold font-mono text-white leading-snug">
                    {selectedReport.title}
                  </h4>
                </div>

                <div className="space-y-3 overflow-y-auto max-h-[220px] pr-1">
                  <div>
                    <span className="telemetry-txt block text-[8px] text-slate-500 mb-1">Briefing Summary</span>
                    <p className="text-[11px] text-slate-350 leading-relaxed font-sans">
                      {selectedReport.summary}
                    </p>
                  </div>
                  
                  <div>
                    <span className="telemetry-txt block text-[8px] text-slate-500 mb-1">Details & Methodology</span>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-mono bg-cyber-black p-2.5 rounded border border-cyber-light/20 whitespace-pre-wrap">
                      {selectedReport.details}
                    </p>
                  </div>
                </div>

                <div className="border-t border-cyber-light/25 pt-3 mt-auto flex items-center justify-between text-[9px] font-mono text-slate-500">
                  <span>Classification: Level-3 Admin</span>
                  <span className="text-brand-green flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Fully Verified
                  </span>
                </div>
              </div>
            ) : (
                <div className="flex items-center justify-center h-full font-mono text-xs text-slate-500">
                  Select a briefing document to decrypt its payload.
                </div>
              )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default ResearchCenter;
