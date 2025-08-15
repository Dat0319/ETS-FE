import { DocumentIcon, TrashIcon } from "@/assets/icon/components";
import Button from "@/components/design/Button/Button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/design/Dialog/Dialog";
import Input from "@/components/design/Input";
import ApplyBtn from "@/components/shared/ApplyBtn";
import CancelBtn from "@/components/shared/CancelBtn";
import { Plus } from "lucide-react";
const ViewDetailDialog = ({ dataViewDetail, closeViewDetail }) => {
  return (
    <Dialog open={!!dataViewDetail} onOpenChange={closeViewDetail}>
      <DialogContent className="max-w-5xl" closeOnOutsideClick={false}>
        <DialogHeader>
          <DialogTitle className="flex gap-x-1 items-center">
            <DocumentIcon width={15} /> Xem chi tiết
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4 px-5">
          <h5 className="font-bold">Thông tin chung</h5>
          <div className="box box-pacing">
            <div className="flex md:grid md:grid-cols-3 md:gap-5">
              <div className="form-group">
                <label htmlFor="">Loại doanh thu</label>
                <Input disabled value={"Chi phí sửa"} />
              </div>
              <div className="form-group">
                <label htmlFor="">Loại doanh thu con</label>
                <Input disabled value={"Chi phí sửa"} />
              </div>
              <div className="form-group">
                <label htmlFor="">Khối</label>
                <Input disabled value={"Chi phí sửa"} />
              </div>
              <div className="form-group">
                <label htmlFor="">Tên khoản thu</label>
                <Input disabled value={"Chi phí sửa"} />
              </div>
              <div className="form-group">
                <label htmlFor="">Giá trị</label>
                <Input disabled value={"Chi phí sửa"} />
              </div>
            </div>
          </div>
          <h5 className="font-bold">CÁC GIAI ĐOẠN HỢP ĐỒNG </h5>
          <div className="box box-pacing">
            <div className="space-x-5 mb-3 md:mb-5">
              <Button status="success" leftIcon={<Plus width={15} />}>
                Thêm
              </Button>

              <Button
                status="danger-outline"
                leftIcon={<TrashIcon width={15} />}
              >
                Xóa
              </Button>
            </div>

            <div className="w-full border rounded">
              <table className="table w-full">
                <thead className="bg-[#F2F2F2]">
                  <tr>
                    <th>
                      <input
                        id="checkbox-table-search-1"
                        type="checkbox"
                        className="w-4 h-4 p-0"
                      />
                    </th>
                    <th>STT</th>
                    <th>Giai đoạn thu</th>
                    <th>Ngày phát sinh</th>
                    <th>Ngày thanh toán</th>
                    <th>Phần trăm(%)</th>
                    <th>Thành tiền</th>
                    <th>Tiến độ</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <input
                        id="checkbox-table-search-1"
                        type="checkbox"
                        className="w-4 h-4 p-0"
                      />
                    </td>
                    <td>1</td>
                    <td>Giai đoạn 1</td>
                    <td>1000000 VNĐ</td>
                    <td>Giai đoạn 1</td>
                    <td>1000000 VNĐ</td>
                    <td>Giai đoạn 1</td>
                    <td>1000000 VNĐ</td>
                    <td>Giai đoạn 1</td>
                  </tr>
                  <tr>
                    <td>
                      <input
                        id="checkbox-table-search-1"
                        type="checkbox"
                        className="w-4 h-4 p-0"
                      />
                    </td>
                    <td>2</td>
                    <td>Giai đoạn 1</td>
                    <td>1000000 VNĐ</td>
                    <td>Giai đoạn 1</td>
                    <td>1000000 VNĐ</td>
                    <td>Giai đoạn 1</td>
                    <td>1000000 VNĐ</td>
                    <td>Giai đoạn 1</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-5">
              <span className="px-3.5 py-2 bg-[#FAFAFA] border rounded">
                <b>*Tổng phần trăm:</b> 50%
              </span>
            </div>
          </div>
        </div>
        <DialogFooter>
          <CancelBtn onClick={closeViewDetail} />
          <ApplyBtn text="Đồng ý" />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ViewDetailDialog;
