import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({ title, value, icon: Icon, trend, trendValue, color = 'red', subtitle }) {
  const colorMap = {
    red:    { bg: 'bg-red-500/10',    border: 'border-red-500/25',    icon: 'text-red-400'    },
    green:  { bg: 'bg-green-500/10',  border: 'border-green-500/25',  icon: 'text-green-400'  },
    blue:   { bg: 'bg-blue-500/10',   border: 'border-blue-500/25',   icon: 'text-blue-400'   },
    yellow: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/25', icon: 'text-yellow-400' },
    purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/25', icon: 'text-purple-400' },
    orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/25', icon: 'text-orange-400' },
  };

  const c = colorMap[color] || colorMap.red;

  return (
    <div className={`relative bg-card border ${c.border} rounded-xl p-4 overflow-hidden group hover:border-opacity-80 transition-all duration-300`}>
      {/* Subtle corner glow */}
      <div className={`absolute -top-4 -right-4 w-16 h-16 ${c.bg} rounded-full blur-xl opacity-60 group-hover:opacity-90 transition-opacity`} />

      {/* Icon — top right */}
      <div className={`absolute top-3 right-3 w-8 h-8 rounded-lg ${c.bg} border ${c.border} flex items-center justify-center`}>
        <Icon className={`w-4 h-4 ${c.icon}`} />
      </div>

      {/* Content */}
      <div className="relative pr-10">
        {/* Title */}
        <p className="text-[10px] text-muted-foreground font-heading tracking-wider uppercase truncate leading-none mb-2">
          {title}
        </p>

        {/* Value */}
        <p className="text-xl font-display font-bold text-foreground leading-none tracking-tight">
          {value}
        </p>

        {/* Subtitle or trend */}
        {trendValue !== undefined ? (
          <div className={`flex items-center gap-1 mt-1.5 text-[10px] font-heading font-medium ${trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
            {trend === 'up' ? <TrendingUp className="w-2.5 h-2.5" /> : <TrendingDown className="w-2.5 h-2.5" />}
            <span>{trendValue}</span>
          </div>
        ) : subtitle ? (
          <p className="text-[10px] text-muted-foreground mt-1.5 leading-none">{subtitle}</p>
        ) : null}
      </div>
    </div>
  );
}