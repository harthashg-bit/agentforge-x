import React, { useState, useEffect } from 'react';
import SectionHeader from '../common/SectionHeader';
import SearchBar from '../common/SearchBar';
import GlassCard from '../common/GlassCard';
import StatusBadge from '../common/StatusBadge';
import { useMemoryVault } from '../../hooks/useMemoryVault';
import { Database, Search, Cpu, Share2, Plus, Calendar, Layers } from 'lucide-react';
import GlowButton from '../common/GlowButton';

export const MemoryVault = () => {
  const { memories, createMemory } = useMemoryVault();
  const [searchVal, setSearchVal] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [filteredMemories, setFilteredMemories] = useState([]);
  
  // Creation modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Business');
  const [content, setContent] = useState('');
  const [keywordsStr, setKeywordsStr] = useState('');

  // Categories list
  const categories = [
    'Research',
    'Business',
    'Customer Data',
    'Product Knowledge',
    'Internal Operations'
  ];

  // Perform filtering locally
  useEffect(() => {
    const query = searchVal.toLowerCase().trim();
    const result = memories.filter(m => {
      const matchQuery = !query || 
        m.title.toLowerCase().includes(query) || 
        m.content.toLowerCase().includes(query) ||
        m.keywords.some(k => k.toLowerCase().includes(query));
      
      const matchCategory = !activeCategory || m.category === activeCategory;
      return matchQuery && matchCategory;
    });
    setFilteredMemories(result);
  }, [memories, searchVal, activeCategory]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const keywords = keywordsStr
      .split(',')
      .map(k => k.trim())
      .filter(k => k !== '');

    await createMemory({
      title: title.trim(),
      category,
      content: content.trim(),
      keywords: keywords.length > 0 ? keywords : ['memory']
    });

    setTitle('');
    setCategory('Business');
    setContent('');
    setKeywordsStr('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Neural Memory Vault"
        subtitle="Vectorized long-term storage and associative knowledge retrieval nodes"
        telemetry={`INDEXED RECORD GROUPS: ${memories.length}`}
        action={
          <GlowButton
            variant="cyan"
            icon={Plus}
            onClick={() => setIsModalOpen(true)}
          >
            Index Record
          </GlowButton>
        }
      />

      {/* Network Nodes Visualization & Search Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Memory Search & List Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center bg-cyber-dark/45 border border-cyber-light/35 p-3 rounded-xl backdrop-blur-md">
            <SearchBar
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search vector addresses or key strings..."
            />
            <div className="flex gap-2">
              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                className="bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-brand-cyan font-mono"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Memory Records Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMemories.map((mem) => (
              <GlassCard 
                key={mem.id}
                glowColor={mem.category === 'Research' ? 'cyan' : mem.category === 'Business' ? 'purple' : 'blue'}
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-2.5">
                    <span className="telemetry-txt text-[8px] text-slate-450 bg-cyber-light/45 border border-cyber-light px-2 py-0.5 rounded font-bold">
                      {mem.category}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      v_db_sync
                    </span>
                  </div>

                  <h4 className="text-sm font-bold font-mono text-white mb-2 leading-snug">
                    {mem.title}
                  </h4>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed mb-4 line-clamp-3">
                    {mem.content}
                  </p>
                </div>

                <div className="border-t border-cyber-light/20 pt-2.5 mt-auto flex flex-wrap gap-1">
                  {mem.keywords.map((word, idx) => (
                    <span 
                      key={idx}
                      className="px-1.5 py-0.5 rounded bg-cyber-light/20 text-slate-450 font-mono text-[9px] border border-cyber-light/35"
                    >
                      #{word}
                    </span>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>

          {filteredMemories.length === 0 && (
            <div className="text-center py-12 font-mono text-xs text-slate-500 border border-dashed border-cyber-light rounded-xl">
              No matching records found in active memory caches.
            </div>
          )}
        </div>

        {/* Neural Network SVG Node Visualizer */}
        <div className="lg:col-span-1">
          <GlassCard glowColor="purple" className="h-full flex flex-col justify-between">
            <div className="border-b border-cyber-light/45 pb-3 mb-4">
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                Associative Neural Relational Map
              </h4>
              <span className="telemetry-txt block text-[8px] text-slate-500">Live Memory Vector Connections</span>
            </div>

            <div className="flex-1 min-h-[300px] border border-cyber-light/30 bg-cyber-black rounded-lg p-3 relative flex items-center justify-center overflow-hidden">
              <svg className="w-full h-full min-h-[280px]" viewBox="0 0 200 200">
                {/* Connection lines */}
                <line x1="100" y1="100" x2="50" y2="50" stroke="rgba(176, 38, 255, 0.4)" strokeWidth="1" />
                <line x1="100" y1="100" x2="150" y2="50" stroke="rgba(0, 245, 212, 0.4)" strokeWidth="1" />
                <line x1="100" y1="100" x2="60" y2="150" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="1" />
                <line x1="100" y1="100" x2="140" y2="140" stroke="rgba(34, 197, 94, 0.4)" strokeWidth="1" />

                <line x1="50" y1="50" x2="150" y2="50" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="0.5" strokeDasharray="2 2" />
                <line x1="60" y1="150" x2="140" y2="140" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="0.5" strokeDasharray="2 2" />

                {/* Central memory core */}
                <circle cx="100" cy="100" r="14" className="fill-cyber-dark stroke-brand-purple stroke-[1.5] animate-pulse" />
                <circle cx="100" cy="100" r="6" className="fill-brand-purple" />

                {/* Satellite memory nodes */}
                <g className="cursor-pointer group">
                  <circle cx="50" cy="50" r="8" className="fill-cyber-dark stroke-brand-cyan stroke-[1] group-hover:stroke-brand-cyan group-hover:r-10 transition-all" />
                  <circle cx="50" cy="50" r="3" className="fill-brand-cyan" />
                  <text x="35" y="38" className="fill-slate-450 font-mono text-[7px] pointer-events-none uppercase">Research</text>
                </g>

                <g className="cursor-pointer group">
                  <circle cx="150" cy="50" r="8" className="fill-cyber-dark stroke-brand-purple stroke-[1] group-hover:stroke-brand-purple" />
                  <circle cx="150" cy="50" r="3" className="fill-brand-purple" />
                  <text x="135" y="38" className="fill-slate-450 font-mono text-[7px] pointer-events-none uppercase">Business</text>
                </g>

                <g className="cursor-pointer group">
                  <circle cx="60" cy="150" r="8" className="fill-cyber-dark stroke-brand-blue stroke-[1] group-hover:stroke-brand-blue" />
                  <circle cx="60" cy="150" r="3" className="fill-brand-blue" />
                  <text x="45" y="165" className="fill-slate-450 font-mono text-[7px] pointer-events-none uppercase">Products</text>
                </g>

                <g className="cursor-pointer group">
                  <circle cx="140" cy="140" r="8" className="fill-cyber-dark stroke-brand-green stroke-[1] group-hover:stroke-brand-green" />
                  <circle cx="140" cy="140" r="3" className="fill-brand-green" />
                  <text x="125" y="155" className="fill-slate-450 font-mono text-[7px] pointer-events-none uppercase">Operations</text>
                </g>
              </svg>
            </div>
            
            <div className="mt-4 pt-3 border-t border-cyber-light/20 text-center">
              <span className="text-[10px] font-mono text-slate-500 block flex items-center justify-center gap-1.5">
                <Share2 className="w-3.5 h-3.5" /> Hover nodes to view index telemetry
              </span>
            </div>
          </GlassCard>
        </div>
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
                <Database className="w-5 h-5 text-brand-cyan" />
                <h3 className="text-lg font-bold font-mono text-white uppercase">Index Vector Knowledge</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Record Title</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Sales Outreach Script v4"
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/35 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-brand-cyan font-mono"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Keywords (comma separated)</label>
                  <input
                    type="text"
                    required
                    value={keywordsStr}
                    onChange={(e) => setKeywordsStr(e.target.value)}
                    placeholder="e.g. billing, stripe, churn, invoices"
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/35 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Record Payload (Content)</label>
                  <textarea
                    required
                    rows="3"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Insert knowledge payload guidelines here..."
                    className="w-full bg-cyber-black border border-cyber-light/80 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/35 font-mono resize-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-cyber-light/35">
                  <GlowButton variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                    Abort
                  </GlowButton>
                  <GlowButton variant="cyan" size="sm" type="submit">
                    Deploy Vector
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

export default MemoryVault;
