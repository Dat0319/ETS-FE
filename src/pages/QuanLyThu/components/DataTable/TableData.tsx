import {
  ActionDoneIcon,
  ActionEditIcon,
  ActionXIcon,
  TrashIcon,
} from "@/assets/icon/components";
import Input from "@/components/design/Input";
import DateInputPicker from "@/components/design/Input/DateInputPicker";
import ToggleCheckInput from "@/components/design/Input/ToggleCheckInput";
import { FormSelect } from "@/components/design/Select/FormSelect";
import { Expense } from "@/store/useExpenseStore";
import { formatDate } from "@/utils/dateTime";
import { useState } from "react";
import ViewDetailDialog from "../ViewDetailDialog";

function TableData({
  expenses,
  onEnableEditItem,
  onCancelEditable,
}: {
  expenses: Expense[];
  onEnableEditItem: (id: number) => void;
  onCancelEditable: (item: Expense) => void;
}) {
  const [dataViewDetail, setDataViewDetail] = useState<Expense | null>();

  const onViewDetail = (expense: Expense) => {
    // TODO: Implement view detail functionality
    console.log("View detail", expense);
    setDataViewDetail(expense);
  };

  const closeViewDetail = () => {
    setDataViewDetail(null);
  };

  return (
    <>
      <ViewDetailDialog
        dataViewDetail={dataViewDetail}
        closeViewDetail={closeViewDetail}
      />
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
                  <label htmlFor="checkbox-table-search-1" className="sr-only">
                    checkbox
                  </label>
                </div>
              </th>
              <th scope="col" className="min-w-8">
                #
              </th>
              <th scope="col" className="min-w-48">
                Loại doanh thu
              </th>
              <th scope="col" className="min-w-32">
                Loại doanh thu con
              </th>
              <th scope="col" className="min-w-48">
                Khối
              </th>
              <th scope="col" className="min-w-48">
                Tên khoản thu
              </th>
              <th scope="col" className="min-w-48">
                Diễn giải khoản thu
              </th>
              <th scope="col" className="min-w-22">
                Giá trị tổng
              </th>
              <th scope="col" className="min-w-28">
                Ngày phát sinh
              </th>
              <th scope="col" className="min-w-36">
                Thời hạn thanh toán{" "}
              </th>
              <th scope="col" className="min-w-28">
                Trạng thái
              </th>
              <th scope="col" className="min-w-28">
                Mức độ ưu tiên
              </th>
              <th scope="col" className="!text-center min-w-18 action">
                Thao tác
              </th>
            </tr>
          </thead>

          <tbody>
            {expenses?.map((item, idx) => {
              if (item.isEditable)
                return (
                  <tr key={item.id}>
                    <td className="w-8 pl-5 pr-3">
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
                    </td>
                    <td className="min-w-8">{idx + 1}</td>
                    <td className="min-w-48">
                      <FormSelect
                        variant="standard"
                        placeholder="chọn"
                        options={[]}
                      />
                    </td>
                    <td className="min-w-28">
                      <FormSelect
                        variant="standard"
                        placeholder="chọn"
                        options={[]}
                      />
                    </td>
                    <td className="min-w-48">
                      <FormSelect
                        variant="standard"
                        placeholder="chọn"
                        options={[]}
                      />
                    </td>
                    <td className="min-w-48">
                      <Input variant="standard" placeholder="Nhập" />
                    </td>
                    <td className="min-w-48">
                      <Input variant="standard" placeholder="Nhập" />
                    </td>
                    <td className="min-w-22">
                      <Input variant="standard" placeholder="Nhập" />
                    </td>
                    <td className="min-w-28">
                      <DateInputPicker variant="standard" />
                    </td>
                    <td className="min-w-36">
                      {" "}
                      <DateInputPicker variant="standard" />
                    </td>
                    <td className="min-w-28">
                      <ToggleCheckInput />
                    </td>
                    <td className="min-w-28">{item.priorityLevel}</td>
                    <td className="!text-center action">
                      <div className="flex justify-center items-center gap-x-2.5">
                        <button
                          className="border-none outline-none"
                          onClick={() => onCancelEditable(item)}
                        >
                          <ActionXIcon width={16} />
                        </button>
                        <button className="border-none outline-none">
                          <ActionDoneIcon width={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              return (
                <tr
                  className="row-expenses"
                  key={item.id}
                  onDoubleClick={() => onViewDetail(item)}
                >
                  <td className="w-8 pl-5 pr-3">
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
                  </td>
                  <td className="min-w-8">{idx + 1}</td>
                  <td className="min-w-48">{item.expenseType?.label}</td>
                  <td className="min-w-28">{item.expenseTypesChildId}</td>
                  <td className="min-w-48">{item.orgLv3Label}</td>
                  <td className="min-w-48">{item.expenseName}</td>
                  <td className="min-w-48">{item.expenseDesc}</td>
                  <td className="min-w-22">{item.moneyTotal}</td>
                  <td className="min-w-28">{formatDate(item.incidentDate)}</td>
                  <td className="min-w-36">{formatDate(item.paymentDate)}</td>
                  <td className="min-w-28">
                    <ToggleCheckInput />
                  </td>
                  <td className="min-w-28">{item.priorityLevel}</td>
                  <td className="!text-center action">
                    <div className="flex justify-center items-center gap-x-2.5">
                      <button
                        className="border-none outline-none"
                        onClick={() => onEnableEditItem(item.id)}
                      >
                        <ActionEditIcon width={16} />
                      </button>
                      <button className="border-none outline-none">
                        <TrashIcon width={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default TableData;
