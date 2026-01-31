'use client';

import React, { useEffect, useState } from 'react';
import { DateRangePicker } from './DateRangePicker';
import { SourceSelect } from './SourceSelect';
import { CategorySelect } from './CategorySelect';
import { TimeSeriesChart } from './TimeSeriesChart';
import { fetchTimeSeries } from '@/lib/api';
import type { TimeSeriesPoint, Source } from '@/lib/types';

const REDDIT_CATEGORIES = ['technology', 'news', 'business', 'science', 'entertainment'];

export function TimeSeriesContent() {
  const today = new Date().toISOString().split('T')[0];
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [startDatetime, setStartDatetime] = useState(`${sevenDaysAgo}T00:00:00`);
  const [endDatetime, setEndDatetime] = useState(`${today}T23:59:59`);
  const [source, setSource] = useState<Source | ''>('');
  const [category, setCategory] = useState('');

  const [data, setData] = useState<TimeSeriesPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isCategoryEnabled = source === 'reddit';

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetchTimeSeries(
          startDatetime,
          endDatetime,
          source || undefined,
          isCategoryEnabled && category ? category : undefined
        );

        if (res.data) {
          setData(res.data);
        } else {
          setError(res.error || 'Failed to load time series data');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [startDatetime, endDatetime, source, category, isCategoryEnabled]);

  const handleStartDateChange = (date: string) => {
    setStartDatetime(`${date.split('T')[0]}T00:00:00`);
  };

  const handleEndDateChange = (date: string) => {
    setEndDatetime(`${date.split('T')[0]}T23:59:59`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Time Series Analysis</h1>
        <p className="text-muted-foreground mt-1">Detailed time-based post and interaction metrics</p>
      </div>

      {/* Filters */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Filters</h2>
        <div className="space-y-4">
          <DateRangePicker
            startDate={startDatetime.split('T')[0]}
            endDate={endDatetime.split('T')[0]}
            onStartDateChange={handleStartDateChange}
            onEndDateChange={handleEndDateChange}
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
        </div>
      </div>

      {/* Chart */}
      <TimeSeriesChart data={data} loading={loading} error={error || undefined} />
    </div>
  );
}
