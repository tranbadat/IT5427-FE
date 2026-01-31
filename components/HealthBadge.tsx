import React from 'react';

interface HealthBadgeProps {
  status?: 'healthy' | 'degraded' | 'down';
  loading?: boolean;
}

export function HealthBadge({ status = 'healthy', loading }: HealthBadgeProps) {
  if (loading) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted animate-pulse">
        <div className="w-2 h-2 rounded-full bg-muted-foreground" />
        <span className="text-sm text-muted-foreground">Checking...</span>
      </div>
    );
  }

  const statusConfig = {
    healthy: {
      bgColor: 'bg-green-900/30',
      borderColor: 'border-green-700/50',
      dotColor: 'bg-green-500',
      text: 'Healthy',
      textColor: 'text-green-300',
    },
    degraded: {
      bgColor: 'bg-yellow-900/30',
      borderColor: 'border-yellow-700/50',
      dotColor: 'bg-yellow-500',
      text: 'Degraded',
      textColor: 'text-yellow-300',
    },
    down: {
      bgColor: 'bg-red-900/30',
      borderColor: 'border-red-700/50',
      dotColor: 'bg-red-500',
      text: 'Down',
      textColor: 'text-red-300',
    },
  } as const;

  const config =
    status && status in statusConfig ? statusConfig[status] : statusConfig.healthy;

  return (
    <div
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${config.bgColor} ${config.borderColor}`}
    >
      <div className={`w-2 h-2 rounded-full ${config.dotColor}`} />
      <span className={`text-sm font-medium ${config.textColor}`}>{config.text}</span>
    </div>
  );
}
