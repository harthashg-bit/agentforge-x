import React from 'react';

export const GlassCard = ({ 
  children, 
  className = '', 
  glowColor = 'cyan', // 'cyan', 'purple', 'blue', 'green', 'none'
  hoverGlow = true,
  onClick
}) => {
  const getGlowStyles = () => {
    switch (glowColor) {
      case 'cyan':
        return 'glass-panel-glow-cyan';
      case 'purple':
        return 'glass-panel-glow-purple';
      case 'blue':
        return 'border-brand-blue/20 shadow-neon-blue/5 hover:border-brand-blue/45';
      case 'green':
        return 'border-brand-green/20 shadow-neon-green/5 hover:border-brand-green/45';
      case 'none':
      default:
        return 'border-cyber-light/45';
    }
  };

  const interactiveClasses = onClick 
    ? 'cursor-pointer hover:-translate-y-1 transition-all duration-300' 
    : '';

  const hoverGlowClass = hoverGlow && glowColor !== 'none'
    ? 'hover:shadow-[0_0_20px_rgba(0,245,212,0.06)]'
    : '';

  return (
    <div 
      className={`glass-panel p-5 ${getGlowStyles()} ${interactiveClasses} ${hoverGlowClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default GlassCard;
