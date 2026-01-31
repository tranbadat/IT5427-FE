'use client';

import React, { useEffect, useState } from 'react';
import { DateRangePicker } from './DateRangePicker';
import { SourceSelect } from './SourceSelect';
import { StatCard } from './StatCard';
import { TimeSeriesChart } from './TimeSeriesChart';
import { HealthBadge } from './HealthBadge';
import { fetchDailySummary, fetchHealth, fetchTimeSeries } from '@/lib/api';
import type { DailySummary, TimeSeriesPoint, HealthStatus, Source } from '@/lib/types';

export function OverviewContent() {
  const today = new Date().toISOString().split('T')[0];
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(thirtyDaysAgo);
  const [endDate, setEndDate] = useState(today);
  const [source, setSource] = useState<Source | ''>('');

  const [dailyData, setDailyData] = useState<DailySummary[]>([]);
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesPoint[]>([]);
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        // Load health status
        const healthRes = await fetchHealth();
        if (healthRes.data) {
          setHealth(healthRes.data);
        }

        // Load daily summary
        const dailyRes = await fetchDailySummary(startDate, endDate, source || undefined);
        if (dailyRes.data) {
          setDailyData(dailyRes.data);
        } else {
          setError(dailyRes.error || 'Failed to load daily summary');
        }

        // Load time series
        const tsRes = await fetchTimeSeries(
          `${startDate}T00:00:00`,
          `${endDate}T23:59:59`,
          source || undefined
        );
        if (tsRes.data) {
          setTimeSeriesData(tsRes.data);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [startDate, endDate, source]);

  const totalPosts = dailyData.reduce((sum, d) => sum + d.total_posts, 0);
  const totalInteractions = dailyData.reduce((sum, d) => sum + d.total_interactions, 0);
  const totalBursts = dailyData.reduce((sum, d) => sum + d.burst_count, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Social Media Analytics</h1>
          <p className="text-muted-foreground mt-1">Monitor social media event burst patterns</p>
        </div>
        <HealthBadge status={health?.status ?? 'healthy'} loading={loading} />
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
          <SourceSelect value={source} onChange={setSource} nullable />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Posts" value={totalPosts} loading={loading} />
        <StatCard title="Total Interactions" value={totalInteractions} loading={loading} />
        <StatCard title="Burst Events" value={totalBursts} loading={loading} />
      </div>

      {/* Time Series Chart */}
      <TimeSeriesChart data={timeSeriesData} loading={loading} error={error || undefined} />
    </div>
  );
}
