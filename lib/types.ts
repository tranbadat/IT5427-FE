export type Source = 'threads' | 'twitter' | 'reddit';
export type Category = string;

export interface DailySummary {
  date: string;
  total_posts: number;
  total_interactions: number;
  burst_count: number;
}

export interface TimeSeriesPoint {
  timestamp: string;
  post_count: number;
  interaction_sum: number;
}

export interface BurstEvent {
  time_bucket: string;
  source: Source;
  category: Category;
  post_count: number;
  burst_score: number;
  is_burst: boolean;
}

export interface TopBurst {
  time_bucket: string;
  source: Source;
  category: Category;
  post_count: number;
  burst_score: number;
}

export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'down';
  timestamp: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
