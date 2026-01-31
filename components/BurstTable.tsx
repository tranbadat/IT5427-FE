'use client';

import React from 'react';
import type { BurstEvent } from '@/lib/types';

interface BurstTableProps {
  data: BurstEvent[];
  loading?: boolean;
  error?: string;
}

export function BurstTable({ data, loading, error }: BurstTableProps) {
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
        <p className="text-sm text-muted-foreground">No burst events found</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/20">
              <th className="px-4 py-3 text-left font-medium text-foreground">Time</th>
              <th className="px-4 py-3 text-left font-medium text-foreground">Source</th>
              <th className="px-4 py-3 text-left font-medium text-foreground">Category</th>
              <th className="px-4 py-3 text-right font-medium text-foreground">Posts</th>
              <th className="px-4 py-3 text-right font-medium text-foreground">Burst Score</th>
              <th className="px-4 py-3 text-center font-medium text-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((event, index) => (
              <tr
                key={index}
                className={`border-b border-border hover:bg-secondary/10 transition-colors ${
                  event.is_burst ? 'bg-green-900/10' : ''
                }`}
              >
                <td className="px-4 py-3 text-foreground">
                  {new Date(event.time_bucket).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-foreground capitalize">{event.source}</td>
                <td className="px-4 py-3 text-foreground">{event.category || '-'}</td>
                <td className="px-4 py-3 text-right text-foreground">{event.post_count.toLocaleString()}</td>
                <td className="px-4 py-3 text-right">
                  <span className={event.burst_score > 0.7 ? 'text-orange-400 font-semibold' : 'text-foreground'}>
                    {event.burst_score.toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  {event.is_burst ? (
                    <span className="inline-block px-2 py-1 rounded bg-green-900/40 text-green-300 text-xs font-medium">
                      Burst
                    </span>
                  ) : (
                    <span className="text-muted-foreground text-xs">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
