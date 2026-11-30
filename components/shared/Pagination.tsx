
import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  query: string;
}

export default function PaginationPage({
  currentPage,
  totalPages,
  query,
}: PaginationProps) {

  // মাত্র একটি Page থাকলে Pagination দেখানোর প্রয়োজন নেই
  if (totalPages <= 1) {
    return null;
  }

  // নতুন Page-এর URL তৈরি
  const getPageUrl = (page: number) => {
    const params = new URLSearchParams(query);

    params.set("page", String(page));

    return `/all-equipments?${params.toString()}`;
  };

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">

      {/* Previous Button */}
      {currentPage > 1 ? (
        <Link
          href={getPageUrl(currentPage - 1)}
          className="rounded-md border px-4 py-2 text-sm hover:bg-gray-100"
        >
          Previous
        </Link>
      ) : (
        <button
          disabled
          className="rounded-md border px-4 py-2 text-sm opacity-40"
        >
          Previous
        </button>
      )}

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <Link
            key={page}
            href={getPageUrl(page)}
            className={`rounded-md border px-4 py-2 text-sm ${
              currentPage === page
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-gray-200 hover:bg-gray-100"
            }`}
          >
            {page}
          </Link>
        )
      )}

      {/* Next Button */}
      {currentPage < totalPages ? (
        <Link
          href={getPageUrl(currentPage + 1)}
          className="rounded-md border px-4 py-2 text-sm hover:bg-gray-100"
        >
          Next
        </Link>
      ) : (
        <button
          disabled
          className="rounded-md border px-4 py-2 text-sm opacity-40"
        >
          Next
        </button>
      )}

    </div>
  );
}
