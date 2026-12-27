import { ArrowLeftIcon, ArrowRightIcon } from './Icons'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  // [1, 2, 3, ...]
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-col items-center gap-5 border-t border-[#EAECF0] pt-5 text-sm font-medium text-[#667085] max-md:border-b max-md:pb-7 md:flex-row md:justify-between dark:border-[#555966] dark:text-white"
    >
      <button
        type="button"
        className="flex cursor-pointer items-center gap-3"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ArrowLeftIcon className="size-5" />
        Previous
      </button>

      <ul className="flex gap-0.5">
        {pages.map((page) => (
          <li key={page}>
            <button
              type="button"
              aria-current={page === currentPage ? 'page' : undefined}
              onClick={() => onPageChange(page)}
              className="size-10 cursor-pointer rounded-lg aria-[current=page]:bg-[#F9F5FF] aria-[current=page]:text-[#7F56D9] dark:aria-[current=page]:text-[#1A1A1A]"
            >
              {page}
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="flex cursor-pointer items-center gap-3"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
        <ArrowRightIcon className="size-5" />
      </button>
    </nav>
  )
}