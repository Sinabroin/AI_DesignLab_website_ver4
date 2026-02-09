'use client';

import Link from 'next/link';
import { Award } from '@/types/award';

interface AwardCardProps {
  award: Award;
}

export default function AwardCard({ award }: AwardCardProps) {
  return (
    <Link 
      href={`/awards/${award.id}`}
      className="group block"
    >
      <article className="bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:border-[#8EC5FC]">
        {/* 썸네일 영역 */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-[#8EC5FC] to-[#E0F2FE] overflow-hidden">
          <img 
            src={award.thumbnail} 
            alt={award.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* 점수 박스 */}
          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg">
            <span className="text-sm font-bold text-[#0F172A]">{award.points}</span>
            <span className="text-xs text-[#6B7280] ml-1">pts</span>
          </div>
          {/* 카테고리 태그 */}
          <div className="absolute bottom-3 left-3">
            <span className="inline-block bg-[#0F172A]/80 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
              {award.category}
            </span>
          </div>
        </div>
        
        {/* 콘텐츠 영역 */}
        <div className="p-5">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-2 line-clamp-2 group-hover:text-[#6C8CFF] transition-colors">
            {award.title}
          </h3>
          <p className="text-sm text-[#6B7280] mb-3 line-clamp-2">
            {award.description}
          </p>
          <div className="flex items-center justify-between text-xs text-[#6B7280]">
            <span className="font-medium">{award.studio}</span>
            <span>{new Date(award.date).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })}</span>
          </div>
          
          {/* 태그들 */}
          {award.tags && award.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {award.tags.slice(0, 3).map((tag, index) => (
                <span 
                  key={index}
                  className="text-xs px-2 py-1 bg-blue-50 text-[#6C8CFF] rounded-md font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
