'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { TopBurst } from '@/lib/types';

interface BarChartProps {
  data: TopBurst[];
  loading?: boolean;
  error?: string;
}

export function BarChartComponent({ data, loading, error }: BarChartProps) {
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

  const chartData = data
    .sort((a, b) => b.burst_score - a.burst_score)
    .slice(0, 20)
    .map((item) => ({
      ...item,
      label: `${item.source} - ${item.category || 'general'}`,
    }));

  return (
    <div className="w-full rounded-lg border border-border bg-card p-6">
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis
            dataKey="label"
            stroke="var(--color-muted-foreground)"
            style={{ fontSize: '0.875rem' }}
            tick={{ fill: 'var(--color-muted-foreground)' }}
            angle={-45}
            textAnchor="end"
            height={100}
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
          <Bar
            dataKey="burst_score"
            fill="var(--color-chart-1)"
            name="Burst Score"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
