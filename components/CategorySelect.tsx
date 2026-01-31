'use client';

import React from 'react';

interface CategorySelectProps {
  value: string;
  onChange: (category: string) => void;
  options: string[];
  label?: string;
  disabled?: boolean;
}

export function CategorySelect({
  value,
  onChange,
  options,
  label = 'Category',
  disabled,
}: CategorySelectProps) {
  return (
    <div className="flex-1 min-w-0">
      <label className="block text-sm font-medium text-foreground mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full px-3 py-2 rounded-md border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <option value="">All Categories</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
