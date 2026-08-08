"use client";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { PaginationProps } from "@/types";

/**
 * Prev/next pagination buttons that update the `pageKey` query param
 * (e.g. `?destinations=2`) without a full page reload.
 */
const PaginationControls = ({
  currentPage,
  totalPage,
  pageKey,
}: PaginationProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set(pageKey, page.toString());

    router.push(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FA8B02] text-white disabled:bg-[#EFEFEF] disabled:text-[#333333]"
      >
        <FiChevronLeft />
      </button>

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage >= totalPage}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FA8B02] text-white disabled:bg-[#EFEFEF] disabled:text-[#333333]"
      >
        <FiChevronRight />
      </button>
    </div>
  );
};

export default PaginationControls;
