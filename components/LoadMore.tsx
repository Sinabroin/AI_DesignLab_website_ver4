'use client';

interface LoadMoreProps {
  onLoadMore: () => void;
}

export default function LoadMore({ onLoadMore }: LoadMoreProps) {
  return (
    <div className="flex justify-center mt-12 mb-8">
      <button
        onClick={onLoadMore}
        className="px-8 py-3 bg-white border-2 border-[#E2E8F0] text-[#0F172A] font-medium rounded-full hover:border-[#8EC5FC] hover:bg-blue-50 hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#8EC5FC] focus:ring-offset-2"
        aria-label="Load more items"
      >
        Load more
      </button>
    </div>
  );
}
