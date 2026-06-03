import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.pages <= 1) return null;

  const { page, pages, hasNext, hasPrev, total } = pagination;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
      <p className="text-sm text-graphite/60">
        Showing page {page} of {pages} ({total} total records)
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={!hasPrev}
          className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium
            border border-gray-200 bg-white text-graphite
            hover:bg-rust/5 hover:border-rust/20
            disabled:opacity-40 disabled:cursor-not-allowed
            transition-all duration-200"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>

        {Array.from({ length: Math.min(pages, 5) }, (_, i) => {
          const pageNum = i + 1;
          const isActive = pageNum === page;
          return (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'bg-rust text-white'
                  : 'border border-gray-200 bg-white text-graphite hover:bg-rust/5'
                }`}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={!hasNext}
          className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium
            border border-gray-200 bg-white text-graphite
            hover:bg-rust/5 hover:border-rust/20
            disabled:opacity-40 disabled:cursor-not-allowed
            transition-all duration-200"
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
