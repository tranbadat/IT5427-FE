'use client';

import React from 'react';
import type { Source } from '@/lib/types';

interface SourceSelectProps {
  value: Source | '';
  onChange: (source: Source | '') => void;
  label?: string;
  nullable?: boolean;
}

const SOURCES: { label: string; value: Source }[] = [
  { label: 'Threads', value: 'threads' },
  { label: 'Twitter', value: 'twitter' },
  { label: 'Reddit', value: 'reddit' },
];

export function SourceSelect({ value, onChange, label = 'Source', nullable }: SourceSelectProps) {
  return (
    <div className="flex-1 min-w-0">
      <label className="block text-sm font-medium text-foreground mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange((e.target.value as Source) || '')}
        className="w-full px-3 py-2 rounded-md border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      >
        {nullable && <option value="">All Sources</option>}
        {SOURCES.map((source) => (
          <option key={source.value} value={source.value}>
            {source.label}
          </option>
        ))}
      </select>
    </div>
  );
}
