import React from 'react';

export const VoiceVisualizer = ({ listening = false }) => {
  // Generate vertical wave bars
  const bars = Array.from({ length: 15 });

  const getAnimationDelay = (idx) => {
    // Stagger animation delays for a natural wave look
    return `${(idx % 5) * 0.15}s`;
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-cyber-black/75 border border-cyber-light/40 rounded-xl max-w-sm mx-auto shadow-inner relative overflow-hidden">
      {/* Glow aura */}
      {listening && (
        <div className="absolute inset-0 bg-brand-cyan/5 filter blur-xl animate-pulse pointer-events-none" />
      )}

      <span className="telemetry-txt block text-[8px] text-slate-500 mb-4">
        {listening ? 'AMPLITUDE RESPONSE MATRIX // ACTIVE' : 'AMPLITUDE RESPONSE MATRIX // STANDBY'}
      </span>

      {/* Waveform bars container */}
      <div className="h-16 flex items-center gap-1 mb-4 justify-center w-full">
        {bars.map((_, idx) => (
          <div
            key={idx}
            className={`w-1 rounded-full transition-all duration-300 ${
              listening 
                ? 'bg-brand-cyan shadow-[0_0_8px_#00F5D4]' 
                : 'bg-cyber-light'
            }`}
            style={{
              height: listening 
                ? `${Math.max(10, Math.floor(Math.random() * 55) + 15)}%` 
                : '15%',
              animation: listening ? 'float 1.2s ease-in-out infinite alternate' : 'none',
              animationDelay: getAnimationDelay(idx)
            }}
          />
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${listening ? 'bg-brand-cyan animate-ping' : 'bg-slate-550'}`} />
        <span className="font-mono text-[10px] text-slate-400">
          {listening ? 'LISTENING // SPEECH CORE SYNAPSE ATTACHED' : 'SYSTEM IDLE // PRESS TRANSCEIVER'}
        </span>
      </div>
    </div>
  );
};

export default VoiceVisualizer;
