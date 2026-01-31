'use client';

import React from 'react';

interface DateRangePickerProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  showTime?: boolean;
}

export function DateRangePicker({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  showTime,
}: DateRangePickerProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="flex-1 min-w-0">
        <label className="block text-sm font-medium text-foreground mb-1">
          Start {showTime ? 'Date & Time' : 'Date'}
        </label>
        <input
          type={showTime ? 'datetime-local' : 'date'}
          value={startDate}
          onChange={(e) => onStartDateChange(e.target.value)}
          className="w-full px-3 py-2 rounded-md border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div className="flex-1 min-w-0">
        <label className="block text-sm font-medium text-foreground mb-1">
          End {showTime ? 'Date & Time' : 'Date'}
        </label>
        <input
          type={showTime ? 'datetime-local' : 'date'}
          value={endDate}
          onChange={(e) => onEndDateChange(e.target.value)}
          className="w-full px-3 py-2 rounded-md border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
    </div>
  );
}
