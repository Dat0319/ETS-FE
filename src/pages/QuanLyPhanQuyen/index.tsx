import { TrashIcon } from "@/assets/icon/components";
import Button from "@/components/design/Button/Button";
import Pagination from "@/components/shared/Pagination";
import usePaging from "@/components/shared/Pagination/usePaging";
import useResponsive from "@/hooks/useResponsive";
import AddNewRole from "./components/AddNewRole";
import BoxDataItem from "./components/BoxDataItem";
import DeleteBtn from "./components/DeleteBtn";
import DownloadBtn from "./components/DownloadBtn";
import FilterBox from "./components/FilterBox";
import s from "./style.module.css";
const fakeData = [
  {
    id: 1,
    role: "[Thu] QL HĐ- BP Chuyên môn",
    name: "Nguyen Van A",
    adCode: "AD001",
    position: "Manager",
    department: "IT",
    creator: "Admin",
    createdAt: "2023-01-01",
  },
  {
    id: 2,
    role: "[Thu] Ngân sách - BP Chuyên môn",
    name: "Tran Thi B",
    adCode: "AD002",
    position: "Chuyên viên CNTT",
    department: "Khối Công nghệ Thông tin",
    creator: "Admin",
    createdAt: "20/02/2025 14:30:25",
  },
  {
    id: 3,
    role: "[Thu] Ngân sách - BP Chuyên môn",
    name: "Tran Thi B",
    adCode: "AD002",
    position: "Chuyên viên CNTT",
    department: "Khối Công nghệ Thông tin",
    creator: "Admin",
    createdAt: "20/02/2025 14:30:25",
  },
  {
    id: 4,
    role: "[Thu] Ngân sách - BP Chuyên môn",
    name: "Tran Thi B",
    adCode: "AD002",
    position: "Chuyên viên CNTT",
    department: "Khối Công nghệ Thông tin",
    creator: "Admin",
    createdAt: "20/02/2025 14:30:25",
  },
  {
    id: 5,
    role: "[Thu] Ngân sách - BP Chuyên môn",
    name: "Tran Thi B",
    adCode: "AD002",
    position: "Chuyên viên CNTT",
    department: "Khối Công nghệ Thông tin",
    creator: "Admin",
    createdAt: "20/02/2025 14:30:25",
  },
  {
    id: 6,
    role: "[Thu] Ngân sách - BP Chuyên môn",
    name: "Tran Thi B",
    adCode: "AD002",
    position: "Chuyên viên CNTT",
    department: "Khối Công nghệ Thông tin",
    creator: "Admin",
    createdAt: "20/02/2025 14:30:25",
  },
  {
    id: 7,
    role: "[Thu] Ngân sách - BP Chuyên môn",
    name: "Tran Thi B",
    adCode: "AD002",
    position: "Chuyên viên CNTT",
    department: "Khối Công nghệ Thông tin",
    creator: "Admin",
    createdAt: "20/02/2025 14:30:25",
  },
  {
    id: 8,
    role: "[Thu] Ngân sách - BP Chuyên môn",
    name: "Tran Thi B",
    adCode: "AD002",
    position: "Chuyên viên CNTT",
    department: "Khối Công nghệ Thông tin",
    creator: "Admin",
    createdAt: "20/02/2025 14:30:25",
  },
  // Add more fake data as needed
];
const QuanLyPhanQuyen = () => {
  const { page, pageSize, onChangePage, onChangePageSize } = usePaging();

  const { larger, smaller } = useResponsive();
  return (
    <div className={s.root}>
      <FilterBox />

      {larger.md && (
        <div className="box mt-4">
          <div className="relative px-5 pt-4 pb-4 mb-1 flex justify-between items-center">
            <h5 className="text-lg">Danh sách phân quyền</h5>

            <div className="absolute -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
              Đã chọn: <b>0</b>
            </div>

            <div className="flex items-center gap-x-5">
              <AddNewRole />
              <DeleteBtn />
              <DownloadBtn />
            </div>
          </div>

          <div className="relative overflow-x-auto shadow w-full pb-6">
            <table className="table">
              <thead className="bg-[#E5E7EB]">
                <tr>
                  <th scope="col" className="w-8 pl-5 pr-3">
                    <div className="flex items-center">
                      <input
                        id="checkbox-table-search-1"
                        type="checkbox"
                        className="w-4 h-4 p-0"
                      />
                      <label
                        htmlFor="checkbox-table-search-1"
                        className="sr-only"
                      >
                        checkbox
                      </label>
                    </div>
                  </th>
                  <th scope="col" className="min-w-8">
                    #
                  </th>
                  <th scope="col" className="min-w-56">
                    Phân quyền
                  </th>
                  <th scope="col" className="min-w-28">
                    Họ và tên
                  </th>
                  <th scope="col" className="min-w-16">
                    Mã AD
                  </th>
                  <th scope="col" className="min-w-30">
                    Chức danh
                  </th>
                  <th scope="col" className="min-w-40">
                    Ban/Chuỗi/Khối
                  </th>
                  <th scope="col" className="min-w-18">
                    Người tạo
                  </th>
                  <th scope="col" className="min-w-32">
                    Thời gian tạo
                  </th>
                  <th scope="col" className="!text-center min-w-16 action">
                    Thao tác
                  </th>
                </tr>
              </thead>

              <tbody>
                {/* Render dữ liệu */}
                {fakeData.map((item) => (
                  <tr className="bg-white border-b" key={item.id}>
                    <th className="w-8 pl-5 pr-3">
                      <div className="flex items-center">
                        <input
                          id={`checkbox-${item.id}`}
                          type="checkbox"
                          className="w-4 h-4 p-0"
                        />
                        <label
                          htmlFor={`checkbox-${item.id}`}
                          className="sr-only"
                        >
                          checkbox
                        </label>
                      </div>
                    </th>
                    <td className="min-w-8">{item.id}</td>
                    <td>{item.role}</td>
                    <td>{item.name}</td>
                    <td>{item.adCode}</td>
                    <td>{item.position}</td>
                    <td>{item.department}</td>
                    <td>{item.creator}</td>
                    <td>{item.createdAt}</td>
                    <td className="flex justify-center action">
                      <Button status="plain" className="text-[#F44336]">
                        <TrashIcon strokeWidth={1} width={16} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            className="mt-5 px-5 pb-4"
            totalCount={2033}
            pageSize={pageSize}
            currentPage={page}
            onPageChange={onChangePage}
            onChangePageSize={onChangePageSize}
          />
        </div>
      )}

      {smaller.md && (
        <>
          <div className="grid grid-cols-3 gap-x-2.5 my-4">
            <AddNewRole />
            <DeleteBtn />
            <DownloadBtn />
          </div>
          <div className="box box-pacing mb-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="flex items-center">
                  <input
                    id="checkbox-table-search-1"
                    type="checkbox"
                    className="w-4 h-4 p-0 border border-[#DEE2E6]"
                  />
                  <label htmlFor="checkbox-table-search-1" className="ml-2">
                    Chọn tất cả
                  </label>
                </div>
              </div>
              <div>
                Đã chọn: <b>0</b>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <BoxDataItem />
            <BoxDataItem />
            <BoxDataItem />
            <BoxDataItem />
            <BoxDataItem />
          </div>

          <Pagination
            className="mt-5 pb-20"
            totalCount={2000}
            pageSize={pageSize}
            currentPage={page}
            onPageChange={onChangePage}
            onChangePageSize={onChangePageSize}
          />
        </>
      )}
    </div>
  );
};

export default QuanLyPhanQuyen;
