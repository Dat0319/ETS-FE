export const APP_NAME = "QLDD";
export const REDIRECT_URL_KEY = "redirectUrl";

// layout
export const SIDE_NAV_WIDTH = 200;
export const SIDE_NAV_COLLAPSED_WIDTH = 60;
export const SPLITTED_SIDE_NAV_MINI_WIDTH = 60;
export const SPLITTED_SIDE_NAV_SECONDARY_WIDTH = 250;
export const HEADER_HEIGHT_CLASS = "h-[60px]";

export const LIMIT_OPTIONS = [
  {
    id: 5,
    value: 5,
  },
  {
    id: 10,
    value: 10,
  },
  {
    id: 20,
    value: 20,
  },
  {
    id: 50,
    value: 50,
  },
  {
    id: 100,
    value: 100,
  },
];
// eslint-disable-next-line @typescript-eslint/no-namespace
export declare namespace TypeAttributes {
  type Size = "lg" | "md" | "sm" | "xs";
  type Shape = "rounded" | "circle" | "none";
  type Status = "success" | "warning" | "danger" | "info";
  type FormLayout = "horizontal" | "vertical" | "inline";
  type ControlSize = "lg" | "md" | "sm";
  type MenuVariant = "light" | "dark" | "themed" | "transparent";
  type Direction = "ltr" | "rtl";
}

export const PLACEMENT = {
  TOP_START: "top-start",
  TOP_CENTER: "top-center",
  TOP_END: "top-end",
  BOTTOM_START: "bottom-start",
  BOTTOM_CENTER: "bottom-center",
  BOTTOM_END: "bottom-end",
  MIDDLE_START_TOP: "middle-start-top",
  MIDDLE_START_BOTTOM: "middle-start-bottom",
  MIDDLE_END_TOP: "middle-end-top",
  MIDDLE_END_BOTTOM: "middle-end-bottom",
};

export type LayoutType = "blank" | "classic";

export const LAYOUT_TYPE_CLASSIC = "classic";
export const LAYOUT_TYPE_BLANK = "blank";

export const LOGIN_INSTRUCTION_PATH = "JOHNREMOTEDEV.pdf";

export const VINGROUP_ORG_ID = 45000000;

export const CONSTANTS = {
  CONFIGS: {
    REVENUE_TIME: "REVENUE_TIME",
    EXPENSE_TIME: "EXPENSE_TIME",
  },
  CURD: {
    CREATE: "CREATE",
    UPDATE: "UPDATE",
    READ: "READ",
    DELETE: "DELETE",
  },
  NOTIFICATION_DETAIL_TYPES: {
    REQUEST: "REQUEST",
    APPRAISAL: "APPRAISAL",
    APPROVAL: "APPROVAL",
    REVENUE: "REVENUE",
    EXPENSE: "EXPENSE",
  },
  NOTIFICATION: {
    DEFAULT: 0, // Thông báo chung
    REGISTRATION: 1, // Requet nghỉ/CTĐT/Sửa giờ, Thay đổi phân ca
  },
  STATUS: {
    /// Chờ tiếp nhận
    WAITING: 1,
    /// Đang xử lý
    IN_PROGRESS: 2,
    /// Tạm dừng
    ON_HOLD: 3,
    /// Đã xử lý
    RESOLVED: 4,
    /// Hoàn thành
    SUCCESS: 5,
    /// Từ chối
    REJECT: 6,
    /// Hủy
    CANCELED: 7,
  },
  STATISTIC_TYPE: {
    YEAR: 1, // Hàng Năm
    QUARTER: 2, // Hàng Qúy
    MONTH: 3, // Hàng Tháng
    WEEK: 4, // Hàng Tuần
  },
  JWTTYPE: {
    ACCESS_TOKEN: "access_token",
    REFRESH_TOKEN: "refresh_token",
  },
  PLATFORM: {
    ANDROID: "Android",
    IOS: "Ios",
    WEB: "Web",
    MOBILE_PLATFORMS: ["Android", "Ios"],
    isMobile: (platform: string): boolean => {
      return CONSTANTS.PLATFORM.MOBILE_PLATFORMS.some((p) =>
        platform.trim().toLowerCase().includes(p.toLowerCase()),
      );
    },
  },

  EnumUserRoles: {
    CHI_NGANSACH_BP_CHUYEN_MON: 1,
    CHI_QLHD_BP_CHUYEN_MON: 2,
    CHI_QLHD_BP_THU_TUC: 3,
    CHI_HS_THANHTOAN_BP_THU_TUC: 4,
    CHI_KHCHI_KE_TOAN: 5,
    CHI_DUYET_CHI_TGD: 6,
    CHI_CAP_NHAT_KE_TOAN: 7,
    THU_NGAN_SACH_BP_CHUYENMON: 50,
    THU_TRIENKHAI_BP_THUTUC: 51,
    THU_HSTHANHTOAN_BPTHUTUC: 52,
    THU_QLTHU_KETOAN: 53,
    THU_QLTHU_TTVH: 54,
    THU_CAPNHAT_KETOAN: 55,
    BAOCAODONGTIEN: 100,
  },

  TABS: {
    EXPENSE: {
      // Chi phí
      BUDGET: "EXPENSE_BUDGET", // ngân sách
      CONTRACT_MANAGEMENT: "EXPENSE_CONTRACT_MANAGEMENT", // quản lý hợp đồng
      PAYMENT_PROFILE: "EXPENSE_PAYMENT_PROFILE", // hồ sơ thanh toán
      SENDING_PLAN: "EXPENSE_SENDING_PLAN", // kế hoach chi
      DIRECTOR_APPROVAL: "EXPENSE_DIRECTOR_APPROVAL", // TGĐ duyệt chi
      REAL_UPDATE: "EXPENSE_REAL_UPDATE", // Cập nhật thực tế
      REPORT: "REPORT", // Báo cáo
      CONFIG: "CONFIG", // Cấu hình
    },
    EXPENSE_STATUS: {
      // Chi phí
      NGAN_SACH_PD: 1, // Ngân sách PD
      HT_KY_HD: 2, // HT Ký HĐ
      HT_BAN_GIAO: 3, // HT bàn giao
      HT_NGHIEM_THU: 4, // HT nghiệm thu
      NHAN_DU_HSTT: 5, // Nhận đủ HSTT
      DA_LAP_KH_CHI: 6, // Đã lập KH chi
      TRINH_PD: 7, // Trình PD
      DA_PD_CHI: 8, // Đã PD Chi
      DA_TU_CHOI_CHI: 9, // Từ chối chi
      DA_LAP_KH_CHI_2: 10, // Đã lập KH chi
      DA_CHI: 11, // Đã chi
      HUY_CHI_NGAN_SACH: 12, // Hủy chi ngân sách
      HUY_CHI_QUAN_LY_HOP_DONG: 13, // Hủy chi quản lý hợp đồng
      HUY_CHI_HO_SO_THANH_TOAN: 14, // Hủy chi hồ sơ thanh toán
      HUY_CHI_KE_HOACH_CHI: 15, // Hủy chi kế hoạch chi
    },
    REQUEST_STATUS: {
      // Yêu cầu cha
      CHO_PHE_DUYET: 100, // Chờ phê duyệt
      DA_PHE_DUYET: 102, // Đã phê duyệt
      DA_TU_CHOI: 103, // Đã từ chối
    },
    REVENUE: {
      // Doanh thu
      BUDGET: "REVENUE_BUDGET", // ngân sách
      DEVELOPMENT: "REVENUE_DEVELOPMENT", // triển khai
      CONTRACT_MANAGEMENT: "REVENUE_CONTRACT_MANAGEMENT", // hồ sơ thanh toán
      PROCESS_MANAGEMENT: "REVENUE_PROCESS_MANAGEMENT", // quản lý tiến độ thu tiền
      REAL_UPDATE: "REVENUE_REAL_UPDATE", // Cập nhật thực tế
    },
    REVENUE_STATUS: {
      // Doanh thu
      NGAN_SACH_PD: 50, // Ngân sách PD
      HT_NGHIEM_THU: 51, // HT nghiệm thu
      HOAN_THANH_HSTT: 52, // Hoàn thành HSTT
      DOI_TAC_NHAN_HSTT_OK: 53, // Đối tác nhận HSTT - OK
      HSTT_DEN_KT_DOI_TAC: 54, // HSTT đến KT đối tác
      KT_DOI_TAC_DA_HEN_THOI_GIAN_THANH_TOAN: 55, // KT đói tác đã hẹn thời gian thanh toán
      DA_NHAN_TIEN: 56, // Đã nhận tiền
      HUY_THU_NGAN_SACH: 57, // Hủy thu ngân sách
      HUY_THU_TRIEN_KHAI: 58, // Hủy thu triển khai
      HUY_THU_HO_SO_THANH_TOAN: 59, // Hủy thu hồ sơ thanh toán
      HUY_THU_QL_TIEN_DO_THU_TIEN: 60, // Hủy thu ql tiến độ thu tiền
    },
  },
};
