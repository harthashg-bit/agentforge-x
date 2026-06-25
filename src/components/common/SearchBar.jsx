import React from 'react';
import { Search, Terminal } from 'lucide-react';

export const SearchBar = ({ 
  value, 
  onChange, 
  placeholder = 'Query central files, vector storage, or type command strings...',
  className = '',
  onTerminalIconClick
}) => {
  return (
    <div className={`relative w-full max-w-lg ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-cyan transition-colors">
        <Search className="w-4 h-4" />
      </div>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-cyber-black/75 border border-cyber-light/65 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:border-brand-cyan/65 focus:ring-1 focus:ring-brand-cyan/20 focus:shadow-[0_0_15px_rgba(0,245,212,0.1)] transition-all font-mono"
      />

      {onTerminalIconClick && (
        <button
          onClick={onTerminalIconClick}
          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-brand-purple transition-colors cursor-pointer"
          title="Open AI Command Terminal"
        >
          <Terminal className="w-4 h-4 animate-pulse-slow" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
