import React, { useEffect, useState } from 'react';
import GlassCard from './GlassCard';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const MetricCard = ({
  title,
  value, // e.g. "128", "42,582", "2.4M", "94%"
  trend, // e.g. "+28%" or "-3%"
  isPositive = true,
  icon: Icon,
  glowColor = 'cyan',
  description
}) => {
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    // Parse numeric parts for count-up animation
    // E.g. "128" -> 128, "42582" -> 42582. If it contains symbols like % or M, we parse them separately.
    const cleanStr = String(value).replace(/[^0-9.]/g, '');
    const numValue = parseFloat(cleanStr);
    
    if (isNaN(numValue)) {
      setDisplayValue(value);
      return;
    }

    const suffix = String(value).replace(/[0-9.,]/g, ''); // %, M, K etc.
    const hasCommas = String(value).includes(',');

    let start = 0;
    const duration = 1000; // 1s
    const stepTime = 30; // 30ms ticks
    const steps = duration / stepTime;
    const increment = numValue / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= numValue) {
        clearInterval(timer);
        setDisplayValue(value);
      } else {
        let rounded = start;
        if (numValue < 10) rounded = parseFloat(start.toFixed(1));
        else rounded = Math.floor(start);

        let formatted = String(rounded);
        if (hasCommas) {
          formatted = rounded.toLocaleString();
        }
        setDisplayValue(`${formatted}${suffix}`);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <GlassCard 
      glowColor={glowColor}
      className="relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
    >
      {/* Decorative cyber grid overlay */}
      <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none cyber-grid" />

      <div className="flex justify-between items-start">
        <div>
          <span className="telemetry-txt block text-xs text-slate-400 mb-1">{title}</span>
          <h3 className="text-3xl font-extrabold tracking-tight text-white mb-2 text-glow-cyan">
            {displayValue}
          </h3>
          {description && (
            <p className="text-[11px] text-slate-500 font-mono">{description}</p>
          )}
        </div>

        {Icon && (
          <div className={`p-2.5 rounded-lg bg-cyber-light/40 border border-cyber-light text-brand-${glowColor} shadow-[0_0_10px_rgba(0,0,0,0.5)]`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {trend && (
        <div className="mt-4 flex items-center justify-between">
          <div className={`flex items-center text-xs font-mono font-bold ${isPositive ? 'text-brand-green' : 'text-rose-500'}`}>
            {isPositive ? (
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5 inline" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5 mr-0.5 inline" />
            )}
            {trend} <span className="text-slate-500 font-normal ml-1">v last period</span>
          </div>
          <div className="w-16 h-1 bg-cyber-light rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${isPositive ? 'bg-brand-green shadow-[0_0_5px_#22C55E]' : 'bg-rose-500'}`}
              style={{ width: isPositive ? '75%' : '35%' }}
            />
          </div>
        </div>
      )}
    </GlassCard>
  );
};

export default MetricCard;
