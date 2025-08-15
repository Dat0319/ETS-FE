import { create } from "zustand";

export interface ProcessStatus {
  // tên trạng thái yêu cầu phê duyệt
  label: string;
  // giá trị trạng thái yêu cầu phê duyệt
  value: number;
  // yêu cầu này có được dùng hay không
  isAvailable: boolean;
}

export enum ApplicationStatusEnum {
  // dữ liệu lấy từ file excel của kế toán import
  PnLArrived = 1, // PNL đã nhận
  BPTC = 2, // Bộ phận thủ tục
}

export interface Revenue {
  // mã loại doanh thu
  revenueTypeId: number;
  // refer loại doanh thu sang bảng loại doanh thu
  revenueType: RevenueType;
  // có quản lý hợp đồng (đi qua bước ql hợp đồng) hay không tại thời điểm tạo hoặc cập nhật phục vụ cho xem báo cáo theo dõi chi phí
  revenueTypeIsManageContract: boolean;
  // mã khối dữ liệu bên sap tại thời điểm tạo chi phí
  orgLv3Id: number;
  // tên khối
  orgLv3Label: string;
  // tên khoản thu
  revenueName: string;
  // diễn giải khoản thu
  revenueDesc: string;
  // giá trị khoản thu
  revenueMoney: number;
  // FILE EXCEL KẾ TOÁN UPLOAD LÊN: số hóa đơn
  contactId: string;
  // FILE EXCEL KẾ TOÁN UPLOAD LÊN: ngày hóa đơn
  contactDate: Date;
  // FILE EXCEL KẾ TOÁN UPLOAD LÊN: mã khách hàng
  customerNo: number;
  // FILE EXCEL KẾ TOÁN UPLOAD LÊN: PIC
  pic: string;
  // tình trạng hồ sơ
  applicationStatus: ApplicationStatusEnum;
  // diễn giải tình trạng hồ sơ
  applicationNote: string;
  // FILE EXCEL KẾ TOÁN UPLOAD LÊN: số ngày thanh toán theo hợp đồng
  paymentNumberFollowContract: number;
  // FILE EXCEL KẾ TOÁN UPLOAD LÊN: số ngày quá hạn thanh toán
  overduePaymentNumber: number;
  // FILE EXCEL KẾ TOÁN UPLOAD LÊN: số tiền còn nợ
  amountOwed: number;
  // FILE EXCEL KẾ TOÁN UPLOAD LÊN: nội dung
  contactContent: string;
  // FILE EXCEL KẾ TOÁN UPLOAD LÊN: loại doanh thu
  contactRevenueType: string;
  // ngày dự kiến hoàn thành
  expectedCompletionDate: Date;
  // người dự kiến hoàn thành
  expectedCompletionBy: string;
  // ngày diễn ra
  incidentDate: Date;
  // người diễn ra
  incidentBy: string;
  // ngày ký hợp đồng
  signContractDate: Date;
  // người ký hợp đồng
  signContractBy: string;
  // ngày gửi hồ sơ
  deliveryDate: Date;
  // người gửi hồ sơ
  deliveryBy: string;
  // ngày đối tác nhận hồ sơ
  acceptanceDate: Date;
  // thông tin đối tác nhận hồ sơ
  acceptanceBy: string;
  // Thời hạn thanh toán (ngày hoàn thành thanh toán)
  completeApplicationDate: Date;
  // người hoàn thành thanh toán
  completeApplicationBy: string;
  // thời hạn thanh toán (ngày thanh toán)
  paymentDate: Date;
  // người thanh toán
  paymentBy: string;
  // ngày phê duyệt
  approverDate: Date;
  // người phê duyệt
  approverBy: string;
  // trạng thái phê duyệt
  processStatusId: number;
  // refer trạng thái phê duyệt sang bảng trạng
  processStatus: ProcessStatus;
  // mã trạng thái doanh thu
  revenueStatus: number;
  // refer trạng thái doanh thu sang bảng trạng doanh thu
  revenueStatuses: RevenueStatus;
  // bắt buộc thành toán
  isRequiredPayment: boolean;
  // ghi chú
  note: string;
  // Tháng tạo int để partition db và tối ưu performance
  monthKey: number;
  // ngày tạo int để partition db và tối ưu performance
  createdAtCheck: number;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
}

export interface RevenueLog {
  // id doanh thu
  revenueId: number;
  // refer doanh thu sang bảng doanh thu
  revenue: Revenue;
  // trạng thái phê duyệt cũ
  oldProcessStatus: number;
  // trạng thái phê duyệt mới
  newProcessStatus: number;
  // ghi chú log
  descriptions: string;
  // thông tin device
  platform: string;
  // thông tin người làm hành động này
  actionBy: string;
  actionName: string;
  // thời gian thực hiện hành động
  actionTime: Date;
}

export interface RevenueStatus {
  // tên trạng thái doanh thu
  label: string;
  // giá trị trạng thái doanh thu
  value: string;
  // xóa mềm dữ liệu phục vụ trace log
  isDeleted: boolean;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
  // thông tin người cập nhật và ngày cập nhật
  updatedBy?: string;
  updatedDate: Date;
}

export interface RevenueType {
  // tên loại doanh thu
  label: string;
  // giá trị loại doanh thu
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

interface RevenueState {
  revenues: Revenue[];
  loading: boolean;
  error: string | null;
  filters: {
    type?: "income" | "expense";
    category?: string;
    startDate?: string;
    endDate?: string;
  };

  setRevenues: (payload: Revenue[]) => void;
  setFilters: (filters: Partial<RevenueState["filters"]>) => void;
  clearFilters: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string) => void;
}

export const useRevenueStore = create<RevenueState>((set, get) => ({
  revenues: [],
  loading: false,
  error: null,
  filters: {},

  setRevenues: (payload: Revenue[]) =>
    set((state) => ({ revenues: [...state.revenues, ...payload] })),

  setFilters: (filters) => {
    set((state) => ({
      filters: { ...state.filters, ...filters },
    }));
  },

  clearFilters: () => {
    set({ filters: {} });
  },
  setLoading: (loading: boolean) => set({ loading }),
  setError: (error: string) => set({ error }),
}));
