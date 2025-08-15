import Pagination from "@/components/shared/Pagination";
import usePaging from "@/components/shared/Pagination/usePaging";
import NotificationItem from "./components/NotificationItem";

const ThongBao = () => {
  const { page, pageSize, onChangePage, onChangePageSize } = usePaging(1, 5);
  return (
    <div className="md:box md:box-pacing">
      <div className="space-y-3.5 md:space-y-5">
        <NotificationItem read />
        <NotificationItem />
        <NotificationItem read />
        <NotificationItem />
        <NotificationItem read />
      </div>

      <Pagination
        className="mt-5 md:px-5 pb-4"
        totalCount={20}
        pageSize={pageSize}
        currentPage={page}
        onPageChange={onChangePage}
        onChangePageSize={onChangePageSize}
      />
    </div>
  );
};

export default ThongBao;
