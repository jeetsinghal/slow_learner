import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export const MetricCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendLabel,
  trendType = 'positive', // 'positive' | 'negative' | 'neutral'
  color = 'indigo', // 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky' | 'purple'
  onClick,
  badge
}) => {
  const colorMap = {
    indigo: {
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/30',
      text: 'text-indigo-400',
      glow: 'glass-glow-indigo',
      badgeBg: 'bg-indigo-950 text-indigo-300 border-indigo-800'
    },
    emerald: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
      glow: 'glass-glow-emerald',
      badgeBg: 'bg-emerald-950 text-emerald-300 border-emerald-800'
    },
    amber: {
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/30',
      text: 'text-amber-400',
      glow: 'glass-glow-amber',
      badgeBg: 'bg-amber-950 text-amber-300 border-amber-800'
    },
    rose: {
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/30',
      text: 'text-rose-400',
      glow: 'shadow-rose-900/30',
      badgeBg: 'bg-rose-950 text-rose-300 border-rose-800'
    },
    sky: {
      bg: 'bg-sky-500/10',
      border: 'border-sky-500/30',
      text: 'text-sky-400',
      glow: 'shadow-sky-900/30',
      badgeBg: 'bg-sky-950 text-sky-300 border-sky-800'
    },
    purple: {
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/30',
      text: 'text-purple-400',
      glow: 'shadow-purple-900/30',
      badgeBg: 'bg-purple-950 text-purple-300 border-purple-800'
    }
  };

  const scheme = colorMap[color] || colorMap.indigo;

  return (
    <div 
      onClick={onClick}
      className={`glass-panel rounded-2xl p-5 transition-all duration-300 hover:border-slate-600 ${
        onClick ? 'cursor-pointer hover:scale-[1.01]' : ''
      } relative overflow-hidden`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-400">{title}</p>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white">{value}</span>
            {trend && (
              <span className={`text-xs font-semibold flex items-center gap-0.5 ${
                trendType === 'positive' ? 'text-emerald-400' :
                trendType === 'negative' ? 'text-rose-400' : 'text-slate-400'
              }`}>
                {trendType === 'positive' && <TrendingUp className="w-3.5 h-3.5" />}
                {trendType === 'negative' && <TrendingDown className="w-3.5 h-3.5" />}
                {trendType === 'neutral' && <Minus className="w-3.5 h-3.5" />}
                {trend}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          {Icon && (
            <div className={`p-3 rounded-xl border ${scheme.bg} ${scheme.border} ${scheme.text}`}>
              <Icon className="w-5 h-5" />
            </div>
          )}
          {badge && (
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${scheme.badgeBg}`}>
              {badge}
            </span>
          )}
        </div>
      </div>

      {(subtitle || trendLabel) && (
        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>{subtitle}</span>
          {trendLabel && <span className="text-slate-500 font-medium">{trendLabel}</span>}
        </div>
      )}
    </div>
  );
};
