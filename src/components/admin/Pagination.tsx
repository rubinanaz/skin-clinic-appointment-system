import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  page: number
  pageSize: number
  totalItems: number
  onPageChange: (page: number) => void
}

function Pagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / pageSize)
  if (totalPages <= 1) return null

  const firstItem = (page - 1) * pageSize + 1
  const lastItem = Math.min(page * pageSize, totalItems)
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav
      aria-label="Appointments pagination"
      className="flex flex-col gap-3 border-t border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
    >
      <p className="text-center text-sm text-muted sm:text-left">
        Showing <span className="font-medium text-ink">{firstItem}-{lastItem}</span> of{' '}
        <span className="font-medium text-ink">{totalItems}</span>
      </p>
      <div className="flex items-center justify-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page === 1}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft aria-hidden="true" size={17} />
        </button>
        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            aria-label={`Page ${pageNumber}`}
            aria-current={pageNumber === page ? 'page' : undefined}
            className={`inline-flex size-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
              pageNumber === page
                ? 'bg-primary text-white'
                : 'text-muted hover:bg-surface hover:text-ink'
            }`}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        ))}
        <button
          type="button"
          aria-label="Next page"
          disabled={page === totalPages}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight aria-hidden="true" size={17} />
        </button>
      </div>
    </nav>
  )
}

export default Pagination
