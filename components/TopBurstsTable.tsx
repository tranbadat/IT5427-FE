'use client';

import React from 'react';
import type { TopBurst } from '@/lib/types';

interface TopBurstsTableProps {
  data: TopBurst[];
  loading?: boolean;
  error?: string;
}

export function TopBurstsTable({ data, loading, error }: TopBurstsTableProps) {
  if (error) {
    return (
      <div className="rounded-lg border border-border bg-card p-6">
        <p className="text-sm text-red-400">Failed to load data: {error}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 animate-pulse">
        <div className="h-96 bg-muted rounded" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-6 text-center">
        <p className="text-sm text-muted-foreground">No burst events found for this date</p>
      </div>
    );
  }

  const sortedData = [...data].sort((a, b) => b.burst_score - a.burst_score);

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/20">
              <th className="px-4 py-3 text-left font-medium text-foreground">Rank</th>
              <th className="px-4 py-3 text-left font-medium text-foreground">Time</th>
              <th className="px-4 py-3 text-left font-medium text-foreground">Source</th>
              <th className="px-4 py-3 text-left font-medium text-foreground">Category</th>
              <th className="px-4 py-3 text-right font-medium text-foreground">Posts</th>
              <th className="px-4 py-3 text-right font-medium text-foreground">Burst Score</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((burst, index) => (
              <tr key={index} className="border-b border-border hover:bg-secondary/10 transition-colors">
                <td className="px-4 py-3 font-semibold text-accent">{index + 1}</td>
                <td className="px-4 py-3 text-foreground">
                  {new Date(burst.time_bucket).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-foreground capitalize">{burst.source}</td>
                <td className="px-4 py-3 text-foreground">{burst.category || '-'}</td>
                <td className="px-4 py-3 text-right text-foreground">{burst.post_count.toLocaleString()}</td>
                <td className="px-4 py-3 text-right">
                  <span className="inline-block px-2 py-1 rounded bg-primary/20 text-primary font-semibold">
                    {burst.burst_score.toFixed(3)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
