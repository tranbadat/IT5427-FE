'use client';

import React, { useEffect, useState } from 'react';
import { SourceSelect } from './SourceSelect';
import { CategorySelect } from './CategorySelect';
import { BarChartComponent } from './BarChart';
import { TopBurstsTable } from './TopBurstsTable';
import { fetchTopBursts } from '@/lib/api';
import type { TopBurst, Source } from '@/lib/types';

const REDDIT_CATEGORIES = ['technology', 'news', 'business', 'science', 'entertainment'];

export function TopBurstsContent() {
  const today = new Date().toISOString().split('T')[0];

  const [date, setDate] = useState(today);
  const [source, setSource] = useState<Source | ''>('');
  const [category, setCategory] = useState('');

  const [data, setData] = useState<TopBurst[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isCategoryEnabled = source === 'reddit';

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetchTopBursts(
          date,
          source || undefined,
          isCategoryEnabled && category ? category : undefined
        );

        if (res.data) {
          setData(res.data);
        } else {
          setError(res.error || 'Failed to load top bursts');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [date, source, category, isCategoryEnabled]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Top Bursts</h1>
        <p className="text-muted-foreground mt-1">Highest scoring burst events for the selected day</p>
      </div>

      {/* Filters */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Filters</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 rounded-md border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <SourceSelect value={source} onChange={setSource} nullable />
            {isCategoryEnabled && (
              <CategorySelect
                value={category}
                onChange={setCategory}
                options={REDDIT_CATEGORIES}
              />
            )}
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <BarChartComponent data={data} loading={loading} error={error || undefined} />

      {/* Table */}
      <TopBurstsTable data={data} loading={loading} error={error || undefined} />
    </div>
  );
}
