'use client';

import { Card, CardBody } from '@heroui/react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'teal' | 'amber' | 'rose' | 'purple' | 'blue';
}

const colorClasses = {
  teal: {
    bg: 'from-teal-500 to-emerald-500',
    shadow: 'shadow-teal-500/30',
    text: 'text-teal-400',
  },
  amber: {
    bg: 'from-amber-500 to-orange-500',
    shadow: 'shadow-amber-500/30',
    text: 'text-amber-400',
  },
  rose: {
    bg: 'from-rose-500 to-pink-500',
    shadow: 'shadow-rose-500/30',
    text: 'text-rose-400',
  },
  purple: {
    bg: 'from-purple-500 to-violet-500',
    shadow: 'shadow-purple-500/30',
    text: 'text-purple-400',
  },
  blue: {
    bg: 'from-blue-500 to-cyan-500',
    shadow: 'shadow-blue-500/30',
    text: 'text-blue-400',
  },
};

export default function StatsCard({
  title,
  value,
  icon: Icon,
  trend,
  color = 'teal',
}: StatsCardProps) {
  const colors = colorClasses[color];

  return (
    <Card className="bg-white/5 border border-white/10">
      <CardBody className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-sm">{title}</p>
            <p className="text-2xl font-bold text-white mt-1">{value}</p>
            {trend && (
              <p className={`text-sm mt-1 ${trend.isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </p>
            )}
          </div>
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.bg} flex items-center justify-center shadow-lg ${colors.shadow}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
