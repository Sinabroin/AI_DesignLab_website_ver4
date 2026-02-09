'use client';

import { categories, dateOptions } from '@/data/mockData';

interface FiltersBarProps {
  currentFilter: string;
  onFilterChange: (filter: string) => void;
  currentDateFilter: string;
  onDateFilterChange: (filter: string) => void;
}

export default function FiltersBar({ 
  currentFilter, 
  onFilterChange,
  currentDateFilter,
  onDateFilterChange 
}: FiltersBarProps) {
  return (
    <div className="bg-white border-b border-[#E2E8F0] sticky top-20 z-40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="relative">
            <label htmlFor="filters" className="sr-only">Filters</label>
            <select
              id="filters"
              value={currentFilter}
              onChange={(e) => onFilterChange(e.target.value)}
              className="appearance-none bg-white border border-[#E2E8F0] rounded-lg px-4 py-2 pr-10 text-sm font-medium text-[#0F172A] hover:border-[#8EC5FC] focus:outline-none focus:ring-2 focus:ring-[#8EC5FC] transition-colors cursor-pointer"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          
          <div className="relative">
            <label htmlFor="date" className="sr-only">Date</label>
            <select
              id="date"
              value={currentDateFilter}
              onChange={(e) => onDateFilterChange(e.target.value)}
              className="appearance-none bg-white border border-[#E2E8F0] rounded-lg px-4 py-2 pr-10 text-sm font-medium text-[#0F172A] hover:border-[#8EC5FC] focus:outline-none focus:ring-2 focus:ring-[#8EC5FC] transition-colors cursor-pointer"
            >
              {dateOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
