import type {
  DailySummary,
  TimeSeriesPoint,
  BurstEvent,
  TopBurst,
  HealthStatus,
  ApiResponse,
} from './types';

const API_BASE = 'http://localhost:8000';

export async function fetchHealth(): Promise<ApiResponse<HealthStatus>> {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) throw new Error('Health check failed');
    const data = await res.json();
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function fetchDailySummary(
  startDate: string,
  endDate: string,
  source?: string
): Promise<ApiResponse<DailySummary[]>> {
  try {
    const params = new URLSearchParams();
    params.append('start_date', startDate);
    params.append('end_date', endDate);
    if (source) params.append('source', source);

    const res = await fetch(`${API_BASE}/daily-summary?${params}`);
    if (!res.ok) throw new Error('Failed to fetch daily summary');
    const data = await res.json();
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function fetchTimeSeries(
  startDatetime: string,
  endDatetime: string,
  source?: string,
  category?: string
): Promise<ApiResponse<TimeSeriesPoint[]>> {
  try {
    const params = new URLSearchParams();
    params.append('start_datetime', startDatetime);
    params.append('end_datetime', endDatetime);
    if (source) params.append('source', source);
    if (category) params.append('category', category);

    const res = await fetch(`${API_BASE}/time-series?${params}`);
    if (!res.ok) throw new Error('Failed to fetch time series');
    const data = await res.json();
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function fetchBurstEvents(
  startDate: string,
  endDate: string,
  source?: string,
  category?: string,
  minBurstScore?: number,
  isBurst?: boolean
): Promise<ApiResponse<BurstEvent[]>> {
  try {
    const params = new URLSearchParams();
    params.append('start_date', startDate);
    params.append('end_date', endDate);
    if (source) params.append('source', source);
    if (category) params.append('category', category);
    if (minBurstScore !== undefined) params.append('min_burst_score', String(minBurstScore));
    if (isBurst !== undefined) params.append('is_burst', String(isBurst));

    const res = await fetch(`${API_BASE}/burst-events?${params}`);
    if (!res.ok) throw new Error('Failed to fetch burst events');
    const data = await res.json();
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function fetchTopBursts(
  date: string,
  source?: string,
  category?: string
): Promise<ApiResponse<TopBurst[]>> {
  try {
    const params = new URLSearchParams();
    params.append('date', date);
    if (source) params.append('source', source);
    if (category) params.append('category', category);

    const res = await fetch(`${API_BASE}/top-bursts?${params}`);
    if (!res.ok) throw new Error('Failed to fetch top bursts');
    const data = await res.json();
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}
