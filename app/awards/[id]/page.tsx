'use client';

import { use } from 'react';
import { mockAwards } from '@/data/mockData';
import Link from 'next/link';

export default function AwardDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const award = mockAwards.find(a => a.id === id);

  if (!award) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#0F172A] mb-4">Award not found</h1>
          <Link href="/" className="text-[#6C8CFF] hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#0F172A] mb-8 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to awards
        </Link>

        <div className="bg-white rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-lg">
          <div className="aspect-[16/9] relative bg-gradient-to-br from-[#8EC5FC] to-[#E0F2FE]">
            <img 
              src={award.thumbnail} 
              alt={award.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block bg-[#0F172A] text-white text-sm font-medium px-4 py-1.5 rounded-full">
                {award.category}
              </span>
              <div className="bg-blue-50 px-4 py-1.5 rounded-full">
                <span className="text-sm font-bold text-[#0F172A]">{award.points}</span>
                <span className="text-xs text-[#6B7280] ml-1">points</span>
              </div>
            </div>

            <h1 className="text-4xl font-bold text-[#0F172A] mb-4">
              {award.title}
            </h1>

            <div className="flex items-center gap-6 text-sm text-[#6B7280] mb-8 pb-8 border-b border-[#E2E8F0]">
              <div>
                <span className="font-medium text-[#0F172A]">{award.studio}</span>
              </div>
              <div>
                {new Date(award.date).toLocaleDateString('ko-KR', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>

            <div className="prose prose-lg max-w-none mb-8">
              <p className="text-[#6B7280] leading-relaxed">
                {award.description}
              </p>
            </div>

            {award.tags && award.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {award.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-blue-50 text-[#6C8CFF] text-sm font-medium rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
