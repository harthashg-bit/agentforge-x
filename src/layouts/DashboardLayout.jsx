import React, { useState, useEffect, useRef } from 'react';
import { useDashboard } from '../context/DashboardContext';
import NotificationItem from '../components/notifications/NotificationItem';
import { 
  LayoutDashboard, Cpu, GitBranch, BarChart3, Database, 
  Search, Bell, Moon, Wifi, Layers, Volume2, HelpCircle, 
  BookOpen, Terminal, ClipboardList, CheckCircle, Menu, X 
} from 'lucide-react';

export const DashboardLayout = ({ children }) => {
  const { 
    currentView, 
    setCurrentView, 
    notifications, 
    markNotifRead,
    systemMetrics,
    searchQuery,
    setSearchQuery,
    isConsoleOpen,
    setIsConsoleOpen
  } = useDashboard();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotifTrayOpen, setIsNotifTrayOpen] = useState(false);
  const canvasRef = useRef(null);

  const unreadNotifs = notifications.filter(n => !n.read);
  const unreadCount = unreadNotifs.length;

  // Sidebar Menu Items definition
  const menuItems = [
    { key: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
    { key: 'agents', label: 'AI Agent Grid', icon: Cpu },
    { key: 'workflows', label: 'Workflow Automations', icon: GitBranch },
    { key: 'analytics', label: 'Telemetry Analytics', icon: BarChart3 },
    { key: 'memory', label: 'Memory Vault', icon: Database },
    { key: 'research', label: 'Research Center', icon: BookOpen },
    { key: 'tasks', label: 'Task Kanban', icon: ClipboardList },
    { key: 'system', label: 'System Health', icon: Layers },
    { key: 'voice', label: 'Voice Control', icon: Volume2 }
  ];

  // Dynamic Background Particle Matrix Canvas Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle nodes configuration
    const particles = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.5 + 0.5
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(0, 245, 212, 0.2)'; // Brand cyan low opacity
      ctx.strokeStyle = 'rgba(176, 38, 255, 0.05)'; // Brand purple low opacity

      // Draw particle dots
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce boundaries
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Draw connections between nearby nodes
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-cyber-black relative overflow-hidden flex flex-col font-sans">
      
      {/* Background Interactive Matrix Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Futuristic Sticky Navbar */}
      <nav className="sticky top-0 z-40 bg-cyber-dark/65 backdrop-blur-xl border-b border-brand-cyan/25 px-4 py-3 flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        {/* Left Side: Menu button & logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 rounded-lg border border-cyber-light/60 hover:border-brand-cyan text-slate-400 hover:text-white transition-all md:hidden cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div 
            className="flex items-center gap-2 cursor-pointer select-none"
            onClick={() => setCurrentView('overview')}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-cyan flex items-center justify-center p-0.5 shadow-neon-cyan/20">
              <div className="w-full h-full bg-cyber-black rounded-md flex items-center justify-center">
                <span className="font-extrabold text-sm text-brand-cyan font-mono tracking-tight text-glow-cyan">AF</span>
              </div>
            </div>
            <h1 className="text-md font-black tracking-widest text-white font-mono uppercase bg-clip-text bg-gradient-to-r from-white via-slate-100 to-brand-cyan">
              AgentForge <span className="text-brand-cyan text-glow-cyan">X</span>
            </h1>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Query files, memory records, vector space..."
              className="w-full bg-cyber-black/75 border border-cyber-light/45 rounded-xl pl-9 pr-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-brand-cyan/60"
            />
          </div>
        </div>

        {/* Right Side: Status and User Profiling */}
        <div className="flex items-center gap-3.5">
          
          {/* Live system state indicator */}
          <div className="hidden lg:flex items-center gap-2 border border-cyber-light/45 bg-cyber-black/40 px-2.5 py-1 rounded-full font-mono text-[9px] text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-ping" />
            <span>SYS HEALTH: 98%</span>
            <span className="text-slate-600">|</span>
            <Wifi className="w-3 h-3 text-brand-cyan" />
            <span>{systemMetrics.apiLatency || 45}ms</span>
          </div>

          {/* Quick Terminal Icon */}
          <button
            onClick={() => setIsConsoleOpen(!isConsoleOpen)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              isConsoleOpen 
                ? 'bg-brand-purple/15 border-brand-purple text-brand-purple shadow-neon-purple/20' 
                : 'border-cyber-light/60 hover:border-brand-purple text-slate-400 hover:text-white'
            }`}
            title="Open Console Shell"
          >
            <Terminal className="w-4 h-4" />
          </button>

          {/* Notification Indicator bell */}
          <button 
            onClick={() => setIsNotifTrayOpen(true)}
            className="p-2 rounded-lg border border-cyber-light/60 hover:border-brand-cyan text-slate-400 hover:text-white transition-all relative cursor-pointer"
            title="Open Notifications Feed"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 border border-cyber-black flex items-center justify-center text-[8px] font-mono font-bold text-white shadow-lg animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Dark theme display indicator */}
          <div className="p-2 rounded-lg border border-cyber-light/35 bg-cyber-black/35 text-brand-cyan">
            <Moon className="w-4 h-4" />
          </div>

          {/* User Profile Avatar with Halo Glow */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-cyber-light/35">
            <div className="relative group cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-cyan to-brand-purple p-0.5 shadow-neon-cyan/20 group-hover:scale-105 transition-transform">
                <img 
                  src="https://api.dicebear.com/7.x/pixel-art/svg?seed=hart" 
                  alt="Administrator Profile" 
                  className="w-full h-full rounded-full bg-cyber-black p-0.5"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-brand-green rounded-full border border-cyber-black" />
            </div>
            <div className="hidden xl:block text-left">
              <span className="block text-xs font-bold text-white font-mono leading-none">H. Administrator</span>
              <span className="telemetry-txt text-[7px] text-slate-500 mt-0.5">Level-3 SEC-OP</span>
            </div>
          </div>

        </div>
      </nav>

      {/* Main Grid: Sidebar + View Canvas */}
      <div className="flex-1 flex relative z-10">
        
        {/* Vertical Navigation Sidebar (Desktop Layout) */}
        <aside className="hidden md:flex flex-col w-64 border-r border-cyber-light/35 bg-cyber-dark/45 backdrop-blur-xl p-4 space-y-6">
          <div className="telemetry-txt text-[9px] text-slate-500 border-b border-cyber-light/20 pb-2">
            Global Command Navigation
          </div>

          <nav className="space-y-1.5 flex-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setCurrentView(item.key)}
                  className={`w-full px-3.5 py-2.5 rounded-xl font-mono text-xs text-left transition-all duration-200 flex items-center gap-3 cursor-pointer ${
                    isActive 
                      ? 'bg-brand-cyan/15 border border-brand-cyan/60 text-brand-cyan shadow-[0_0_15px_rgba(0,245,212,0.06)]' 
                      : 'bg-transparent border border-transparent text-slate-400 hover:text-white hover:bg-cyber-light/35'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brand-cyan' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Sidebar Telemetry Block */}
          <div className="p-3 bg-cyber-black/75 border border-cyber-light/45 rounded-lg space-y-1.5 font-mono text-[9px] text-slate-500">
            <span className="telemetry-txt block text-[7px] text-slate-400">Node telemetry logs</span>
            <div>CPU Load: <span className="text-brand-cyan">{systemMetrics.cpu}%</span></div>
            <div>AI Agent Count: <span className="text-brand-purple">6 active</span></div>
            <div>Grid DB Fallback: <span className="text-brand-green">ONLINE</span></div>
          </div>
        </aside>

        {/* Sidebar (Mobile Slide-out Drawers) */}
        {isSidebarOpen && (
          <div className="fixed inset-0 bg-cyber-black/85 backdrop-blur-sm z-50 md:hidden">
            <div className="w-64 h-full bg-cyber-dark border-r border-cyber-light/45 p-4 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-cyber-light/45 pb-3">
                  <span className="font-mono text-xs font-bold text-white uppercase">COMMAND GRID</span>
                  <button onClick={() => setIsSidebarOpen(false)} className="text-slate-400 hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentView === item.key;
                    return (
                      <button
                        key={item.key}
                        onClick={() => {
                          setCurrentView(item.key);
                          setIsSidebarOpen(false);
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl font-mono text-xs text-left transition-all flex items-center gap-3 cursor-pointer ${
                          isActive 
                            ? 'bg-brand-cyan/20 border border-brand-cyan/70 text-brand-cyan shadow-neon-cyan/5' 
                            : 'bg-transparent border border-transparent text-slate-400 hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="p-3 bg-cyber-black border border-cyber-light/45 rounded-lg font-mono text-[9px] text-slate-500">
                <span>AFX-SHELL v4.12 // region-US</span>
              </div>
            </div>
          </div>
        )}

        {/* Main Canvas view area */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto max-w-full">
          {children}
        </main>
      </div>

      {/* Slide-over Notification Center Tray */}
      {isNotifTrayOpen && (
        <div className="fixed inset-y-0 right-0 w-80 max-w-full bg-cyber-dark border-l border-brand-cyan/30 z-50 shadow-[0_0_40px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-col justify-between">
          <div className="p-4 flex flex-col h-full overflow-hidden">
            {/* Tray Header */}
            <div className="flex items-center justify-between border-b border-cyber-light/45 pb-3.5 mb-4">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-brand-cyan animate-pulse" />
                <span className="font-mono text-xs font-bold text-white uppercase">Real-Time Event Logs</span>
              </div>
              <button 
                onClick={() => setIsNotifTrayOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {unreadNotifs.slice(0, 8).map((item) => (
                <NotificationItem
                  key={item.id}
                  item={item}
                  onMarkRead={markNotifRead}
                />
              ))}

              {unreadCount === 0 && (
                <div className="flex flex-col items-center justify-center h-48 text-center text-slate-500 font-mono text-[10px]">
                  <CheckCircle className="w-6 h-6 text-brand-green opacity-40 mb-1.5" />
                  All telemetry cleared.
                </div>
              )}
            </div>
            
            <div className="border-t border-cyber-light/35 pt-4 mt-auto">
              <button
                onClick={() => {
                  setCurrentView('notifications');
                  setIsNotifTrayOpen(false);
                }}
                className="w-full py-2 bg-cyber-light/45 border border-cyber-light rounded-lg font-mono text-[10px] text-slate-350 hover:text-white hover:border-brand-cyan hover:bg-brand-cyan/15 text-center transition-all cursor-pointer"
              >
                Open Notification Hub
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Futuristic Sticky Footer */}
      <footer className="z-20 bg-cyber-dark/45 border-t border-cyber-light/20 py-2.5 px-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-[10px] font-mono text-slate-500">
        <div className="flex items-center gap-2">
          <span className="font-extrabold tracking-wider text-slate-350">AGENTFORGE X</span>
          <span className="text-slate-700">|</span>
          <span>v4.12.0 Enterprise</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
            AI Core Synapses: Connected
          </span>
          <span className="hidden sm:inline">© 2026 AgentForge AI Systems. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default DashboardLayout;
