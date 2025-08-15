import { LIMIT_OPTIONS } from "@/constants";
import useResponsive from "@/hooks/useResponsive";
import { cn } from "@utils/cn";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { DOTS, usePagination } from "./usePagination";

type Props = {
  onPageChange: (index: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage?: number;
  pageSize?: number;
  className?: string;
  onChangePageSize?: (index: number) => void;
};

const Pagination = (props: Props) => {
  const { larger, smaller } = useResponsive();
  const {
    onPageChange,
    totalCount,
    siblingCount = 1,
    currentPage = 1,
    pageSize = 10,
    className,
    onChangePageSize,
  } = props;
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize,
  });
  // If there are less than 2 times in pagination range we shall not render the component

  const hiddenPaging = currentPage === 0 || paginationRange.length < 2;
  const pageItemClass = `border bg-white border-[#DEE2E6] h-[30px] w-[30px] flex justify-center items-center rounded hover:text-[#707070] hover:bg-[#e9ecef] outline-none`;
  const pageActive = "!bg-[#C0802B] !text-white";
  const disabled =
    "cursor-not-allowed hover:bg-transparent hover:text-[#707070]";
  const lastPage = paginationRange[paginationRange.length - 1];

  const onNext = () => {
    onPageChange(currentPage + 1);
  };
  const onFirst = () => {
    onPageChange(1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };
  const onLast = () => {
    onPageChange(lastPage);
  };

  if (smaller.md) {
    return (
      <div className={cn("space-y-4", className)}>
        <div className="flex justify-between">
          <div className="flex gap-x-2">
            <label htmlFor="limit">Hiển thị </label>
            <select
              className="border border-app-gray-100 outline-none focus:outline-none rounded focus:ring-1 max-w-13 focus-within:ring-1 placeholder-app-gray-100"
              name="limit"
              id="limit"
              onChange={(val) => onChangePageSize?.(parseInt(val.target.value))}
              // value={limit}
            >
              {LIMIT_OPTIONS?.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.value}
                </option>
              ))}
            </select>
          </div>
          {totalCount && <span className="text-xs">Tổng số: {totalCount}</span>}
        </div>

        {!hiddenPaging && (
          <div>
            <div className="flex justify-center items-center gap-x-1 text-[#707070]">
              {larger.md && (
                <button
                  aria-label="pagination go to first page"
                  className={cn(pageItemClass, {
                    [disabled]: currentPage === 1,
                  })}
                  disabled={currentPage === 1}
                  onClick={onFirst}
                >
                  <ChevronsLeft width={16} />
                </button>
              )}

              <button
                aria-label="pagination pre page"
                className={cn(pageItemClass, {
                  [disabled]: currentPage === 1,
                })}
                disabled={currentPage === 1}
                onClick={onPrevious}
              >
                <ChevronLeft width={16} />
              </button>
              {paginationRange.map((pageNumber, index) => {
                // If the pageItem is a DOT, render the DOTS unicode character
                if (pageNumber === DOTS) {
                  return (
                    <div key={index} className="px-1">
                      &#8230;
                    </div>
                  );
                }

                // Render our Page Pills
                return (
                  <button
                    key={index}
                    aria-label={`page ${pageNumber}`}
                    className={cn(pageItemClass, {
                      [pageActive]: pageNumber === currentPage,
                    })}
                    // disabled={currentPage === pageNumber}
                    onClick={() => onPageChange(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                );
              })}
              {/*  Right Navigation arrow */}
              <button
                aria-label="pagination next page"
                className={cn(pageItemClass, {
                  [disabled]: currentPage === lastPage,
                })}
                disabled={currentPage === lastPage}
                onClick={onNext}
              >
                <ChevronRight width={16} />
              </button>
              {larger.md && (
                <button
                  aria-label="pagination go last page"
                  className={cn(pageItemClass, {
                    [disabled]: currentPage === lastPage,
                  })}
                  disabled={currentPage === lastPage}
                  onClick={onLast}
                >
                  <ChevronsRight width={16} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn("flex justify-between items-center flex-wrap", className)}
    >
      <div className="flex gap-x-2">
        <label htmlFor="limit">Hiển thị </label>

        <select
          className="border border-app-gray-100 outline-none focus:outline-none rounded focus:ring-1 max-w-13 focus-within:ring-1 placeholder-app-gray-100"
          name="limit"
          id="limit"
          onChange={(val) => onChangePageSize?.(parseInt(val.target.value))}
          // value={limit}
        >
          {LIMIT_OPTIONS?.map((item) => (
            <option key={item.id} value={item.id}>
              {item.value}
            </option>
          ))}
        </select>
      </div>
      {!hiddenPaging && (
        <div>
          <div className="flex items-center gap-x-0.5 md:gap-x-2 text-[#707070]">
            <button
              aria-label="pagination go to first page"
              className={cn(pageItemClass, {
                [disabled]: currentPage === 1,
              })}
              disabled={currentPage === 1}
              onClick={onFirst}
            >
              <ChevronsLeft width={16} />
            </button>

            <button
              aria-label="pagination pre page"
              className={cn(pageItemClass, {
                [disabled]: currentPage === 1,
              })}
              disabled={currentPage === 1}
              onClick={onPrevious}
            >
              <ChevronLeft width={16} />
            </button>
            {paginationRange.map((pageNumber, index) => {
              // If the pageItem is a DOT, render the DOTS unicode character
              if (pageNumber === DOTS) {
                return (
                  <div key={index} className="px-1">
                    &#8230;
                  </div>
                );
              }

              // Render our Page Pills
              return (
                <button
                  key={index}
                  aria-label={`page ${pageNumber}`}
                  className={cn(pageItemClass, {
                    [pageActive]: pageNumber === currentPage,
                  })}
                  // disabled={currentPage === pageNumber}
                  onClick={() => onPageChange(pageNumber)}
                >
                  {pageNumber}
                </button>
              );
            })}
            {/*  Right Navigation arrow */}
            <button
              aria-label="pagination next page"
              className={cn(pageItemClass, {
                [disabled]: currentPage === lastPage,
              })}
              disabled={currentPage === lastPage}
              onClick={onNext}
            >
              <ChevronRight width={16} />
            </button>
            <button
              aria-label="pagination go last page"
              className={cn(pageItemClass, {
                [disabled]: currentPage === lastPage,
              })}
              disabled={currentPage === lastPage}
              onClick={onLast}
            >
              <ChevronsRight width={16} />
            </button>
          </div>
        </div>
      )}

      {totalCount && <span className="text-xs">Tổng số: {totalCount}</span>}
    </div>
  );
};

export default Pagination;
