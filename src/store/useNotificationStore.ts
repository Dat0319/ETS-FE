import { create } from "zustand";

export interface Notification {
  // loại thông báo
  type: number;
  // tiêu đề thông báo
  title: string;
  //Tiêu đề tiếng anh
  enTitle?: string;
  // mô tả thông báo
  description?: string;
  // dữ liệu đóng json đính kèm
  data?: string;
  // nội dung thông báo
  content?: string;
  //Content tiếng anh
  enContent?: string;
  // url thông báo
  url?: string;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
  // đóng json response xem đã bắn notification firebase thành công chưa
  firebaseResponse?: string;
  // xóa mềm dữ liệu phục vụ trace log
  isDeleted: boolean;
  // trạng thái thông báo
  status: number;
  // đóng json dữ liệu organization phục vụ bắn notification firebase group topic
  levelData?: string;
  // số lượng đã xem thông báo
  viewTotal: number;
  // danh sách những người được bán thống báo
  specificUsers?: string;
  // mã công ty
  companyCode?: string;
  // thông báo của yêu cầu nào
  requestId?: number;
  // thông báo của yêu cầu con nào
  subRequestId?: string;
  // loại yêu cầu
  requestTypeId: number;
  // loại thông báo dạng string
  detailType?: string;
  // có file đính kèm trong thông báo hay không
  hadAttachment?: boolean;
  // Tháng tạo int để partition db và tối ưu performance
  monthKey: number;
}

export interface NotificationSpecificUser {
  // tên người được đính kèm thông báo
  specificUser: number;
  // mã yêu cầu thông báo
  notificationId: number;
  // mã yêu cầu mà người dùng này được xem
  requestTypeId: number;
  // cụ thể loại yêu cầu hoặc loại thông báo
  type: number;
  // xóa mềm dữ liệu phục vụ trace log
  isDeleted: boolean;
  // trạng thái của người dùng với thông báo
  status: number;
  // mã yêu cầu
  requestId: number;
  // mã yêu cầu con
  subRequestId?: string;
  // refer thông báo sang bảng thông báo
  notification: Notification;
}

export interface UserNotification {
  // mã người dùng đính kèm của thông báo
  userId: number;
  // mã thông báo
  notificationId: number;
  // loại thông báo
  type: number;
  // thông báo này đã đọc hay chưa
  isRead: boolean;
  // ngày tạo
  createdDate: Date | null;
}

interface NotificationState {
  notifications: Notification[];
  loading: boolean;
  error: string | null;
  filters: {
    type?: "income" | "expense";
    category?: string;
    startDate?: string;
    endDate?: string;
  };

  setNotifications: (notifications: Notification[]) => void;
  setFilters: (filters: Partial<NotificationState["filters"]>) => void;
  clearFilters: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string) => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  loading: false,
  error: null,
  filters: {},

  setNotifications: (payload: Notification[]) =>
    set((state) => ({ notifications: [...state.notifications, ...payload] })),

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
