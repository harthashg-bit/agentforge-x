import React from 'react';

export const GlowButton = ({
  children,
  onClick,
  type = 'button',
  variant = 'cyan', // 'cyan', 'purple', 'blue', 'green', 'outline'
  size = 'md', // 'sm', 'md', 'lg'
  disabled = false,
  className = '',
  icon: Icon
}) => {
  const getVariantStyles = () => {
    if (disabled) {
      return 'bg-cyber-gray border-cyber-light text-slate-500 cursor-not-allowed opacity-50';
    }

    switch (variant) {
      case 'cyan':
        return 'bg-brand-cyan/20 border-brand-cyan text-brand-cyan shadow-neon-cyan/20 hover:bg-brand-cyan hover:text-cyber-black';
      case 'purple':
        return 'bg-brand-purple/20 border-brand-purple text-brand-purple shadow-neon-purple/20 hover:bg-brand-purple hover:text-white';
      case 'blue':
        return 'bg-brand-blue/20 border-brand-blue text-brand-blue shadow-neon-blue/20 hover:bg-brand-blue hover:text-white';
      case 'green':
        return 'bg-brand-green/20 border-brand-green text-brand-green shadow-neon-green/20 hover:bg-brand-green hover:text-cyber-black';
      case 'outline':
      default:
        return 'bg-transparent border-cyber-light text-slate-300 hover:border-slate-400 hover:text-white';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-xs rounded-md font-medium';
      case 'lg':
        return 'px-6 py-3 text-base rounded-xl font-bold tracking-wider';
      case 'md':
      default:
        return 'px-4 py-2 text-sm rounded-lg font-semibold tracking-wide';
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`border font-mono transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95 ${getVariantStyles()} ${getSizeStyles()} ${className}`}
    >
      {Icon && <Icon className={`${size === 'sm' ? 'w-3.5 h-3.5' : 'w-4.5 h-4.5'}`} />}
      {children}
    </button>
  );
};

export default GlowButton;
