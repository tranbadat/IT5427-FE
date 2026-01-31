'use client';

import React, { useEffect, useState } from 'react';
import { DateRangePicker } from './DateRangePicker';
import { SourceSelect } from './SourceSelect';
import { CategorySelect } from './CategorySelect';
import { BurstTable } from './BurstTable';
import { fetchBurstEvents } from '@/lib/api';
import type { BurstEvent, Source } from '@/lib/types';

const REDDIT_CATEGORIES = ['technology', 'news', 'business', 'science', 'entertainment'];

export function BurstsContent() {
  const today = new Date().toISOString().split('T')[0];
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(sevenDaysAgo);
  const [endDate, setEndDate] = useState(today);
  const [source, setSource] = useState<Source | ''>('');
  const [category, setCategory] = useState('');
  const [minBurstScore, setMinBurstScore] = useState('0');
  const [isBurst, setIsBurst] = useState<'all' | 'true' | 'false'>('all');

  const [data, setData] = useState<BurstEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isCategoryEnabled = source === 'reddit';

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetchBurstEvents(
          startDate,
          endDate,
          source || undefined,
          isCategoryEnabled && category ? category : undefined,
          minBurstScore ? parseFloat(minBurstScore) : undefined,
          isBurst === 'all' ? undefined : isBurst === 'true'
        );

        if (res.data) {
          setData(res.data);
        } else {
          setError(res.error || 'Failed to load burst events');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [startDate, endDate, source, category, minBurstScore, isBurst, isCategoryEnabled]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Burst Events</h1>
        <p className="text-muted-foreground mt-1">Analyze detected burst events and their characteristics</p>
      </div>

      {/* Filters */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Filters</h2>
        <div className="space-y-4">
          <DateRangePicker
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
          />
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
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 min-w-0">
              <label className="block text-sm font-medium text-foreground mb-1">Min Burst Score</label>
              <input
                type="number"
                min="0"
                max="1"
                step="0.1"
                value={minBurstScore}
                onChange={(e) => setMinBurstScore(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex-1 min-w-0">
              <label className="block text-sm font-medium text-foreground mb-1">Burst Status</label>
              <select
                value={isBurst}
                onChange={(e) => setIsBurst(e.target.value as 'all' | 'true' | 'false')}
                className="w-full px-3 py-2 rounded-md border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Events</option>
                <option value="true">Bursts Only</option>
                <option value="false">Non-Bursts Only</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <BurstTable data={data} loading={loading} error={error || undefined} />
    </div>
  );
}
