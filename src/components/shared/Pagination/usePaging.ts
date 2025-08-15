import { useState } from "react";

const usePaging = (_page = 1, _pageSize = 10) => {
  const [page, setPage] = useState(_page);
  const [pageSize, setPageSize] = useState(_pageSize);

  const onChangePage = (page: number) => {
    setPage(page);
  };
  const onChangePageSize = (pageSize: number) => {
    setPageSize(pageSize);
    setPage(1);
  };

  return {
    page,
    pageSize,
    onChangePage,
    onChangePageSize,
  };
};

export default usePaging;
