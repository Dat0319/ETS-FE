import { CONSTANTS } from "@/constants";
import { create } from "zustand";
import { ProcessStatus } from "./useRevenueStore";

// Enum for ExpenseTypesChild - loại chi phí con đang fix cứng 04 giá trị theo confirm của BA Linh
export enum ExpenseTypesChild {
  Year = 1, // Hàng Năm
  Quarter = 2, // Hàng Qúy
  Month = 3, // Hàng Tháng
  Week = 4, // Hàng Tuần
}

// Interface for Expense - Tiến độ chi
export interface Expense {
  // ID của chi phí
  id: number;
  // Tab mặc định
  tab: string;
  // Loại chi phí
  expenseTypeId: number;
  expenseType?: ExpenseType;
  // Có quản lý hợp đồng hay không
  expenseTypeIsManageContract: boolean;
  // Loại chi phí con với các giá trị fix cứng
  expenseTypesChildId: ExpenseTypesChild;
  // Mã khối dữ liệu bên SAP tại thời điểm tạo chi phí
  orgLv3Id: number;
  // Tên khối
  orgLv3Label: string;
  // Tên khoản chi
  expenseName: string;
  // Diễn dải khoản chi
  expenseDesc: string;
  // Giá trị chi
  moneyCost: number;
  // Giá trị tổng
  moneyTotal: number;
  // Ngày phát sinh
  incidentDate: Date;
  // Người phát sinh
  incidentBy: string;
  // Ngày ký hợp đồng
  signContractDate: Date;
  // Người ký hợp đồng
  signContractBy: string;
  // Thời hạn bàn giao
  deliveryDate: Date;
  // Người bàn giao
  deliveryBy: string;
  // Ngày nghiệm thu
  acceptanceDate: Date;
  // Người nghiệm thu
  acceptanceBy: string;
  // Thời hạn nhận đủ hồ sơ
  completeApplicationDate: Date;
  // Người nhận đủ hồ sơ
  completeApplicationBy: string;
  // Thời hạn thanh toán
  paymentDate: Date;
  // Người thanh toán
  paymentBy: string;
  // Ngày phê duyệt
  approverDate: Date;
  // Người phê duyệt
  approverBy: string;
  // Lý do từ chối phê duyệt
  approverComment: string;
  // Trạng thái phê duyệt
  processStatusId: number;
  // Bắt buộc phê duyệt
  isApproval: boolean;
  // Bắt buộc thanh toán
  isRequiredPayment: boolean;
  // Mã nhà cung cấp
  supplyId: number;
  supplier?: Supplier;
  // Ghi chú
  note: string;
  // Tháng tạo int để partition db và tối ưu performance
  monthKey: number; // Ngày tạo int để partition db và tối ưu performance;
  createdAtCheck: number; // Thông tin người tạo;
  createdBy?: string; // Ngày tạo;
  createdDate: Date;
  priorityLevel?: string;
  isEditable?: boolean;
  isNew?: boolean;
}

export interface ExpenseLog {
  // id chi phí
  expenseId: number;
  // refer chi phí sang bảng chi phí
  expense: Expense;
  oldProcessStatus: number;
  newProcessStatus: number;
  // đóng json log
  descriptions: string;
  // thông tin device
  platform: string;
  // thông tin người làm hành động này
  actionBy: string;
  actionName: string;
  actionTime: Date;
}

export interface ExpenseStage {
  // mã giai đoạn thanh toán con
  expenseId: number;
  // refer sang bảng chi phí
  expense: Expense;
  // tên giai đoạn
  stateName: string;
  // ngày phát sinh
  incidentDate: Date;
  // ngày thanh toán
  paymentDate: Date;
  // giá trị phần trăm
  percentValue: number;
  // thành tiền
  money: number;
  // tiến độ
  paymentSchedule: string;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
  // thông tin người cập nhật và ngày cập nhật
  updatedBy?: string;
  updatedDate: Date;
}

export interface ExpenseRequest {
  // mã yêu cầu cha
  requestId: number;
  // refer yêu cầu cha sang bảng yêu cầu
  request: Request;
  // mã yêu cầu chi phí
  expenseId: number;
  // refer yêu cầu chi phí sang bảng yêu cầu
  expense: Expense;
  // mã trạng thái yêu cầu
  processStatusId: number;
  // refer trạng thái phê duyệt sang bảng trạng
  processStatus: ProcessStatus;
  // comment người duyet
  approverComment?: string;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
}

export interface ExpenseType {
  // tên loại chi phí
  label: string;
  // giá trị loại chi phí
  value: string;
  // có quản lý hợp đồng (đi qua bước ql hợp đồng) hay không
  isManageContract: boolean;
  // xóa mềm dữ liệu phục vụ trace log
  isDeleted: boolean;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
  // thông tin người cập nhật và ngày cập nhật
  updatedBy?: string;
  updatedDate: Date;
}

export interface Request {
  // tiêu đề yêu cầu cha
  title: string;
  // mã trạng thái yêu cầu
  processStatusId: number;
  // refer trạng thái phê duyệt sang bảng trạng
  processStatus: ProcessStatus;
  // số lượng yêu cầu chi phí con được gộp
  countChild: number;
  // comment phê duyệt
  approverComment?: string;
  // người phê duyệt
  approverBy: string;
  // ngày phê duyệt
  approverDate: Date;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
  // Tháng tạo int để partition db và tối ưu performance
  monthKey: number;
  // ngày tạo int để partition db và tối ưu performance
  createdAtCheck: number;
  // refer sang một yêu cầu chi phí
  expenseRequestLatest: ExpenseRequest;
  // refer sang danh sách yêu cầu chi phí
  expenseRequests: ExpenseRequest[];
}
export interface Supplier {
  // tên nhà cung cấp
  label: string;
  // giá trị nhà cung cấp
  value: string;
  // mô tả nhà cung cấp
  description?: string;
  // xóa mềm dữ liệu phục vụ trace log
  isDeleted: boolean;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
  // thông tin người cập nhật và ngày cập nhật
  updatedBy?: string;
  updatedDate: Date;
  // refer chi phí sang bảng chi phí
  expense: Expense;
}

export interface ExpenseQueryModel {
  tab: string;
  startDate?: string | undefined; // Using string because DateTime in .NET is serialized as ISO 8601 string in JSON
  endDate?: string | undefined;
  id?: number | undefined;
  expenseTypeId?: number | undefined;
  expenseTypesChildId?: number | undefined;
  orgLv3Id?: number | undefined;
  expenseName?: string;
  supplyId?: number | undefined;
  q?: string;
  page: number;
  size: number;
}

interface ExpenseState {
  expenses: Expense[];
  filters: ExpenseQueryModel;
  loading: boolean;
  error: string | null;

  setExpenses: (configs: Expense[]) => void;
  setFilters: (filters: Partial<ExpenseState["filters"]>) => void;
  clearFilters: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string) => void;
}

const INIT_FILTER = {
  tab: CONSTANTS.TABS.EXPENSE.BUDGET,
  startDate: undefined,
  endDate: undefined,
  id: undefined,
  expenseTypeId: undefined,
  expenseTypesChildId: undefined,
  orgLv3Id: undefined,
  expenseName: "",
  supplyId: undefined,
  q: "",
  page: 1,
  size: 10,
};

export const useExpenseStore = create<ExpenseState>((set, get) => ({
  expenses: [],
  loading: false,
  error: null,
  filters: INIT_FILTER,

  setExpenses: (payload: Expense[]) =>
    set((state) => ({ expenses: [...state.expenses, ...payload] })),
  setFilters: (filters) => {
    set((state) => ({ filters: { ...state.filters, ...filters } }));
  },
  clearFilters: () => {
    set({ filters: INIT_FILTER });
  },
  setLoading: (loading: boolean) => set({ loading }),
  setError: (error: string) => set({ error }),
}));
