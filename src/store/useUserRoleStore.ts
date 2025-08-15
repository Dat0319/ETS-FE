import { create } from "zustand";
import { UserNotification } from "./useNotificationStore";

export interface Role {
  // tên role (phân quyền)
  label: string;
  // code định nghĩa role (KYC for business logic)
  code: string;
  // mô tả vai trò
  description?: string;
  // xóa mềm dữ liệu phục vụ trace log
  isDeleted: boolean;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
  // thông tin người cập nhật và ngày cập nhật
  updatedBy?: string;
  updatedDate?: Date;
  // refer sang danh sach users đang có role này
  userRoles: UserRole[];
  // gán ngược id vào đây cho FE lấy value
  value: number;
}

export interface RoleLog {
  // mã user thực hiện log action
  userId: number;
  // refer người dùng sang bảng người dùng
  user: User;
  // mã phân quyền
  roleId: number;
  // refer phân quyền sang bảng phân quyền
  role: Role;
  // loại log
  type: string; // CREATE, DELETE, UPDATE
  // tên role tại thời điểm log
  label: string;
  // mã role tại thời điểm log
  code: string;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
  createdAtCheck: number;
}

export interface User {
  // tên người dùng bằng ad => unique
  userName: string;
  // họ và tên người dùng
  fullName: string;
  // mã người dùng
  employeeNo: string;
  // ảnh đại diện người dùng
  avatar?: string;
  // thông tin điện thoại di động của người dùng
  mobile: string;
  // chức danh công việc
  jobTitle: string;
  // cấp bậc phúc lợi
  benefitLevel: string;
  // email
  email: string;
  // company email
  companyEmail?: string;
  // mã tổ chức cha
  orgLvId?: number;
  // mã P&L
  orgLv2Id?: number;
  // tên công ty
  companyName: string;
  // mã công ty bằng mã V
  companyCode: string;
  // mã ban chuối khối
  orgLv3Id?: number;
  // tên ban chuỗi khối
  orgLv3Text?: string;
  // mã phòng vùng miền
  orgLv4Id?: number;
  // tên phòng vùng miền
  orgLv4Text?: string;
  // mã đơn vị thành viên
  orgLv5Id?: number;
  // tên đơn vị thành viên
  orgLv5Text?: string;
  // dữ liệu platform lần cuối user đăng nhập
  platform?: string;
  // id thông báo cuối cùng user đã xem
  lastNotificationIdSeen: number;
  // token firebase
  firebaseToken?: string;
  // mã quốc tịch
  culture: string;
  // !! cấu hình là người quản trị toàn hệ thống
  isSystemAdmin: boolean;
  // thông tin người tạo và ngày tạo
  createdBy?: string;
  createdDate: Date;
  // thông tin người cập nhật và ngày cập nhật
  updatedBy?: string;
  updatedDate?: Date;
  // refer danh sách roles của một người dùng
  userRoles: UserRole[];
  // danh sách thông báo đã đọc của người dùng nếu cần
  userNotifications: UserNotification[];
}

export interface UserRole {
  // mã người dùng
  userId: number;
  // refer người dùng sang bảng người dùng
  user: User;
  // mã phân quyền
  roleId: number;
  // refer phân quyền sang bảng phân quyền
  role: Role;
  // mã P&L phân quyền
  orgsLv2?: string;
  // thông tin người tạo và ngày tạo
  createdBy: string;
  createdDate?: Date;
  createdAtCheck: number;
}

export interface UserDevice {
  // unique identifier for the entity
  id: number;
  // token devices cua user
  deviceToken: string;
  // ngày cập nhật token
  updatedDate: Date;
  // dữ liệu platform của user
  platform: string;
  // mã người dùng đính kèm của token này
  userId: number;
}

interface UserRoleState {
  userRoles: UserRole[];
  loading: boolean;
  error: string | null;
  filters: {
    type?: "income" | "expense";
    category?: string;
    startDate?: string;
    endDate?: string;
  };

  setUserRoles: (userRole: UserRole[]) => void;
  setFilters: (filters: Partial<UserRoleState["filters"]>) => void;
  clearFilters: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string) => void;
}

export const useUserRoleStore = create<UserRoleState>((set: any, get: any) => ({
  userRoles: [],
  loading: false,
  error: null,
  filters: {},

  setUserRoles: (payload: UserRole[]) =>
    set((state: UserRoleState) => ({
      userRoles: [...state.userRoles, ...payload],
    })),

  setFilters: (filters: UserRoleState["filters"]) => {
    set((state: UserRoleState) => ({
      filters: { ...state.filters, ...filters },
    }));
  },

  clearFilters: () => {
    set({ filters: {} });
  },
  setLoading: (loading: boolean) => set({ loading }),
  setError: (error: string) => set({ error }),
}));
