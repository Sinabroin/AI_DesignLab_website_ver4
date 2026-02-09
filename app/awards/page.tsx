'use client';

import { useState, useMemo } from 'react';
import AwardCard from '@/components/AwardCard';
import FiltersBar from '@/components/FiltersBar';
import LoadMore from '@/components/LoadMore';
import { mockAwards } from '@/data/mockData';

const ITEMS_PER_PAGE = 12;

/**
 * ACE Awards 갤러리 페이지
 * 
 * ACE 멤버들의 우수 활동 사례를 카드 형태로 표시합니다.
 */
export default function AwardsPage() {
  const [filter, setFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('Latest');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const filteredAwards = useMemo(() => {
    let awards = [...mockAwards];
    
    // 카테고리 필터
    if (filter !== 'All') {
      awards = awards.filter(award => award.category === filter);
    }
    
    // 날짜 정렬
    awards.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return awards;
  }, [filter, dateFilter]);

  const visibleAwards = filteredAwards.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAwards.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + ITEMS_PER_PAGE);
  };

  return (
    <div className="min-h-screen">
      <FiltersBar 
        currentFilter={filter} 
        onFilterChange={setFilter}
        currentDateFilter={dateFilter}
        onDateFilterChange={setDateFilter}
      />
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleAwards.map((award) => (
            <AwardCard key={award.id} award={award} />
          ))}
        </div>
        
        {hasMore && (
          <LoadMore onLoadMore={handleLoadMore} />
        )}
      </div>
    </div>
  );
}
