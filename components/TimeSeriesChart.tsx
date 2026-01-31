'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { TimeSeriesPoint } from '@/lib/types';

interface TimeSeriesChartProps {
  data: TimeSeriesPoint[];
  loading?: boolean;
  error?: string;
}

export function TimeSeriesChart({ data, loading, error }: TimeSeriesChartProps) {
  if (error) {
    return (
      <div className="w-full h-96 rounded-lg border border-border bg-card p-6 flex items-center justify-center">
        <p className="text-sm text-red-400">Failed to load data: {error}</p>
      </div>
    );
  }

  if (loading || !data || data.length === 0) {
    return (
      <div className="w-full h-96 rounded-lg border border-border bg-card p-6 animate-pulse">
        <div className="h-full bg-muted rounded" />
      </div>
    );
  }

  const chartData = data.map((point) => ({
    ...point,
    timestamp: new Date(point.timestamp).toLocaleString(),
  }));

  return (
    <div className="w-full rounded-lg border border-border bg-card p-6">
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis
            dataKey="timestamp"
            stroke="var(--color-muted-foreground)"
            style={{ fontSize: '0.875rem' }}
            tick={{ fill: 'var(--color-muted-foreground)' }}
          />
          <YAxis stroke="var(--color-muted-foreground)" style={{ fontSize: '0.875rem' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--color-card)',
              border: `1px solid var(--color-border)`,
              borderRadius: '0.5rem',
            }}
            labelStyle={{ color: 'var(--color-foreground)' }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="post_count"
            stroke="var(--color-chart-1)"
            name="Post Count"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="interaction_sum"
            stroke="var(--color-chart-2)"
            name="Interactions"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
