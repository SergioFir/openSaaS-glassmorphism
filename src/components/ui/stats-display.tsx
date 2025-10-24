import * as React from 'react';
import { cn } from '../../lib/utils';

export interface StatItemProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  highlight?: boolean;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

export interface StatsDisplayProps {
  stats: StatItemProps[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export function StatsDisplay({ stats, columns = 3, className }: StatsDisplayProps) {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4',
  };

  return (
    <div className={cn('grid gap-6', gridCols[columns], className)}>
      {stats.map((stat, index) => (
        <StatItem key={index} {...stat} index={index} />
      ))}
    </div>
  );
}

function StatItem({ label, value, icon, highlight, trend, trendValue, index = 0 }: StatItemProps & { index?: number }) {
  const rotations = ['', 'rotate-brutal-1', 'rotate-brutal-r-1', ''];
  const rotation = rotations[index % rotations.length];

  const trendColors = {
    up: 'text-success border-success',
    down: 'text-destructive border-destructive',
    neutral: 'text-muted-foreground border-border',
  };

  return (
    <div
      className={cn(
        'border-5 border-border p-6 transition-all duration-100',
        highlight
          ? 'bg-primary text-primary-foreground shadow-brutal-lg hover:shadow-brutal-xl hover:translate-x-[-3px] hover:translate-y-[-3px]'
          : 'bg-card text-card-foreground shadow-brutal hover:shadow-brutal-lg hover:translate-x-[-2px] hover:translate-y-[-2px]',
        rotation
      )}
    >
      {/* Icon */}
      {icon && <div className='mb-3 text-3xl'>{icon}</div>}

      {/* Value */}
      <div className='text-4xl md:text-5xl font-black mb-2 leading-none'>{value}</div>

      {/* Label */}
      <div className='text-sm font-bold uppercase tracking-wide mb-3 opacity-80'>{label}</div>

      {/* Trend */}
      {trend && trendValue && (
        <div className='inline-flex items-center gap-1'>
          <span
            className={cn(
              'px-2 py-1 border-2 text-xs font-black uppercase',
              trendColors[trend]
            )}
          >
            {trend === 'up' && '↑'}
            {trend === 'down' && '↓'}
            {trend === 'neutral' && '→'}
            {trendValue}
          </span>
        </div>
      )}
    </div>
  );
}

export { StatItem };
