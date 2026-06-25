import React from 'react';
import GlassCard from './GlassCard';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// Register all ChartJS elements
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Global defaults for Chart.js in dark theme
ChartJS.defaults.color = '#94a3b8'; // text-slate-400
ChartJS.defaults.font.family = 'Inter, sans-serif';
ChartJS.defaults.responsive = true;
ChartJS.defaults.maintainAspectRatio = false;

export const ChartContainer = ({ 
  title, 
  subtitle,
  children, 
  className = '',
  glowColor = 'none',
  height = 'h-64'
}) => {
  return (
    <GlassCard glowColor={glowColor} className={`flex flex-col ${className}`}>
      {title && (
        <div className="mb-4 border-b border-cyber-light/20 pb-2">
          <h4 className="text-sm font-bold font-mono uppercase tracking-wider text-slate-200">
            {title}
          </h4>
          {subtitle && (
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{subtitle}</p>
          )}
        </div>
      )}
      <div className={`relative w-full ${height}`}>
        {children}
      </div>
    </GlassCard>
  );
};

export default ChartContainer;
