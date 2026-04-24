import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const visiblePages = Array.from({ length: totalPages }, (_, index) => index + 1).filter(
    (page) => page >= Math.max(1, currentPage - 2) && page <= Math.min(totalPages, currentPage + 2)
  );

  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <Link
        href={`/?page=${Math.max(1, currentPage - 1)}`}
        className={`rounded-xl border px-4 py-2 transition hover:bg-zinc-100 ${
          currentPage === 1 ? "pointer-events-none opacity-50" : ""
        }`}
      >
        Назад
      </Link>

      {visiblePages.map((page) => (
        <Link
          key={page}
          href={`/?page=${page}`}
          className={`rounded-xl border px-4 py-2 transition hover:bg-zinc-100 ${
            page === currentPage ? "bg-black text-white hover:bg-black" : ""
          }`}
        >
          {page}
        </Link>
      ))}

      <Link
        href={`/?page=${Math.min(totalPages, currentPage + 1)}`}
        className={`rounded-xl border px-4 py-2 transition hover:bg-zinc-100 ${
          currentPage === totalPages ? "pointer-events-none opacity-50" : ""
        }`}
      >
        Вперёд
      </Link>
    </div>
  );
}