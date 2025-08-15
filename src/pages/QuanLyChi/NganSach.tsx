import { SendIcon, TrashIcon } from "@/assets/icon/components";
import Button from "@/components/design/Button/Button";
import { useExpenses } from "@/hooks/data/useExpense";
import useResponsive from "@/hooks/useResponsive";
import { Expense, useExpenseStore } from "@/store/useExpenseStore";
import { Download, Plus, Upload } from "lucide-react";
import { useEffect } from "react";
import TableData from "./components/DataTable/TableData";
import FilterBox from "./components/FilterBox";
import TabList from "./components/TabList";

const mockExpense: Expense = {
  id: 1,
  expenseTypeId: 2,
  expenseTypeIsManageContract: true,
  expenseTypesChildId: 3,
  orgLv3Id: 101,
  orgLv3Label: "Finance",
  expenseName: "Office Rent",
  expenseDesc: "Monthly office rent payment",
  moneyCost: 5000.0,
  moneyTotal: 5000,
  incidentDate: new Date(),
  incidentBy: "John Doe",
  signContractDate: new Date(),
  signContractBy: "Jane Smith",
  deliveryDate: new Date(),
  deliveryBy: "Michael Brown",
  acceptanceDate: new Date(),
  acceptanceBy: "Lisa Green",
  completeApplicationDate: new Date(),
  completeApplicationBy: "David Johnson",
  paymentDate: new Date(),
  paymentBy: "Emily White",
  approverDate: new Date(),
  approverBy: "James Black",
  approverComment: "Approved",
  processStatusId: 1,
  isApproval: true,
  isRequiredPayment: false,
  supplyId: 50,
  note: "This is an important expense",
  monthKey: 202504,
  createdAtCheck: 20250403,
  createdBy: "System",
  createdDate: new Date(),
};

const NganSach = () => {
  const {
    expenses,
    loading,
    error,
    filters,
    setFilters,
    setExpenses,
    setLoading,
    setError,
  } = useExpenseStore();
  const { data, isLoading, isError } = useExpenses(filters);
  const { larger } = useResponsive();

  useEffect(() => {
    if (data && !isError) {
      setExpenses(data);
    }
  }, [data]);

  const addNewItem = () => {
    setExpenses([
      { isEditable: true, id: Date.now(), isNew: true } as Expense,
      ...expenses,
    ]);
  };
  const onEnableEditItem = (id: number) => {
    setExpenses(
      expenses.map((item: Expense) =>
        item.id === id ? { ...item, isEditable: true } : item,
      ),
    );
  };
  const onCancelEditable = (item: Expense) => {
    if (item.isNew) {
      setExpenses(expenses.filter((i: Expense) => i.id !== item.id));
      return;
    } else {
      setExpenses(
        expenses.map((x: Expense) =>
          x.id === item.id ? { ...x, isEditable: false } : x,
        ),
      );
    }
  };

  return (
    <div className="w-full">
      <div className="relative w-full overflow-x-auto">
        <TabList />
      </div>

      <FilterBox />
      {larger.md ? (
        <div className="box">
          <div className="relative box-pacing flex justify-between items-center">
            <div className="flex items-center gap-x-5">
              <Button
                leftIcon={<Plus width={16} />}
                status="success"
                onClick={addNewItem}
              >
                Thêm
              </Button>
              <Button
                leftIcon={<TrashIcon width={16} />}
                status="danger-outline"
                onClick={addNewItem}
                disabled
              >
                Xóa
              </Button>
            </div>

            <div className="absolute -translate-x-[100px] lg:-translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
              Đã chọn: <b>0</b>
            </div>

            <div className="flex items-center gap-x-5">
              <Button leftIcon={<SendIcon width={16} />} status="primary">
                Gửi
              </Button>
              <Button leftIcon={<Upload width={16} />} status="primary-outline">
                Tải lên
              </Button>
              <Button
                leftIcon={<Download width={16} />}
                className="border border-[#9F1E25] bg-white text-[#9F1E25] hover:bg-[#9F1E2510]"
              >
                Tải về
              </Button>
            </div>
          </div>

          <TableData
            expenses={expenses}
            onEnableEditItem={onEnableEditItem}
            onCancelEditable={onCancelEditable}
          />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-x-4">
            <Button className="bg-white text-[#4CAF50] min-w-min shadow">
              <Plus width={16} />
            </Button>
            <Button className="bg-white text-[#F44336] min-w-min shadow">
              <TrashIcon width={16} />
            </Button>

            <Button className="bg-white text-[#34A4F9] min-w-min shadow">
              <Upload width={16} />
            </Button>

            <Button className="bg-white text-[#9F1E25] min-w-min shadow">
              <Download width={16} />
            </Button>
          </div>
          <div className="box box-pacing my-4">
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
        </>
      )}
    </div>
  );
};

export default NganSach;
