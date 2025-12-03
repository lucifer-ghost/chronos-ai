import React from 'react';

export type StatusColor = 'green' | 'orange';

interface StatusIndicatorProps {
  label: string;
  color: StatusColor;
  tooltipText?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ label, color, tooltipText }) => {
  const styles = {
    green: {
      dot: 'bg-green-500',
      shadow: 'shadow-[0_0_5px_rgba(34,197,94,0.6)]'
    },
    orange: {
      dot: 'bg-orange-500',
      shadow: 'shadow-[0_0_5px_rgba(249,115,22,0.6)]'
    }
  };

  const currentStyle = styles[color];
  const finalTooltipText = tooltipText || `${label}: ACTIVE`;

  return (
    <div className="relative group cursor-help flex items-center gap-2">
      <span>{label}</span>
      <div className="flex gap-1">
        <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${currentStyle.dot} ${currentStyle.shadow}`}></div>
        <div className={`w-1.5 h-1.5 rounded-full animate-pulse delay-75 ${currentStyle.dot} ${currentStyle.shadow}`}></div>
        <div className={`w-1.5 h-1.5 rounded-full animate-pulse delay-150 ${currentStyle.dot} ${currentStyle.shadow}`}></div>
      </div>

      {/* Tooltip */}
      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 bg-slate-900/90 border border-cyan-500/50 text-cyan-100 text-xs font-mono rounded shadow-[0_0_15px_rgba(0,0,0,0.5)] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 backdrop-blur-sm">
        {finalTooltipText}
        {/* Tiny arrow pointing up */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-px border-4 border-transparent border-b-cyan-500/50"></div>
      </div>
    </div>
  );
};