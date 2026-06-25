import React from 'react';

export const SectionHeader = ({ 
  title, 
  subtitle, 
  telemetry, 
  action,
  glowColor = 'cyan' // 'cyan', 'purple'
}) => {
  const getGlowStyle = () => {
    if (glowColor === 'purple') {
      return 'bg-brand-purple shadow-[0_0_8px_#B026FF]';
    }
    return 'bg-brand-cyan shadow-[0_0_8px_#00F5D4]';
  };

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-cyber-light/35 pb-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className={`w-1.5 h-6 rounded-full ${getGlowStyle()}`} />
          <h2 className="text-xl font-extrabold tracking-wide text-white uppercase font-mono">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-xs text-slate-400 font-mono tracking-wide">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
        {telemetry && (
          <div className="flex items-center gap-2 text-right">
            <span className="telemetry-txt block">{telemetry}</span>
            <div className={`w-2 h-2 rounded-full bg-brand-${glowColor} animate-ping`} />
          </div>
        )}
        {action && (
          <div>
            {action}
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionHeader;
