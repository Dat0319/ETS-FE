import { ActionName } from "@/constants/actionName";
import { Routes } from "@/types/routes";
import { lazy } from "react";
import authRoute from "./authRoute";

export const publicRoutes: Routes = [...authRoute];

export const protectedRoutes: Routes = [
  {
    key: "caidatcauhinh",
    path: "/cai-dat-cau-hinh",
    component: lazy(() => import("@pages/CauHinh")),
    authority: [ActionName.QLCauHinh],
    meta: {
      header: "Cài đặt cấu hình",
    },
  },
  {
    key: "test",
    path: "/test",
    component: lazy(() => import("@pages/Home")),
    authority: [],
    meta: {
      header: "Test page",
      layout: "blank",
    },
  },
  {
    key: "quanlychi",
    path: "/quan-ly-chi",
    component: lazy(() => import("@pages/QuanLyChi")),
    authority: [
      ActionName.ChiNganSach,
      ActionName.ChiQLHDChuyenMon,
      ActionName.ChiQLHDTHUTUC,
      ActionName.ChiHSThanhToan,
      ActionName.ChiKeHoacChi,
    ],
    meta: {
      header: "Quản lý chi",
    },
  },
  {
    key: "quanlychi",
    path: "/quan-ly-chi/ngan-sach",
    component: lazy(() => import("@pages/QuanLyChi/NganSach")),
    authority: [ActionName.ChiNganSach],
    meta: {
      header: "Quản lý chi",
    },
  },
  {
    key: "quanlychi",
    path: "/quan-ly-chi/ql-hop-dong",
    component: lazy(() => import("@pages/QuanLyChi/QLHopDong")),
    authority: [ActionName.ChiQLHDChuyenMon, ActionName.ChiQLHDTHUTUC],
    meta: {
      header: "Quản lý chi",
    },
  },
  {
    key: "quanlychi",
    path: "/quan-ly-chi/hs-thanh-toan",
    component: lazy(() => import("@pages/QuanLyChi/HsThanhToan")),
    authority: [ActionName.ChiHSThanhToan],
    meta: {
      header: "Quản lý chi",
    },
  },
  {
    key: "quanlychi",
    path: "/quan-ly-chi/ke-hoach-thu",
    component: lazy(() => import("@pages/QuanLyChi/KeHoachChi")),
    authority: [ActionName.ChiKeHoacChi],
    meta: {
      header: "Quản lý chi",
    },
  },
  {
    key: "quanlythu",
    path: "/quan-ly-thu",
    component: lazy(() => import("@pages/QuanLyThu")),
    authority: [
      ActionName.ThuNganSach,
      ActionName.ThuTrienKhai,
      ActionName.ThuHSThanhToan,
      ActionName.ThuQLThuTienKT,
      ActionName.ThuQLThuTienTTVH,
    ],
    meta: {
      header: "Quản lý thu",
    },
  },
  {
    key: "quanlythu",
    path: "/quan-ly-thu/ngan-sach",
    component: lazy(() => import("@pages/QuanLyThu/NganSach")),
    authority: [ActionName.ThuNganSach],
    meta: {
      header: "Quản lý thu",
    },
  },
  {
    key: "quanlythu",
    path: "/quan-ly-thu/ql-hop-dong",
    component: lazy(() => import("@pages/QuanLyThu/QLHopDong")),
    authority: [ActionName.ThuTrienKhai, ActionName.ThuHSThanhToan],
    meta: {
      header: "Quản lý thu",
    },
  },
  {
    key: "quanlythu",
    path: "/quan-ly-thu/hs-thanh-toan",
    component: lazy(() => import("@pages/QuanLyThu/HsThanhToan")),
    authority: [ActionName.ThuQLThuTienKT],
    meta: {
      header: "Quản lý thu",
    },
  },
  {
    key: "quanlythu",
    path: "/quan-ly-thu/ke-hoach-chi",
    component: lazy(() => import("@pages/QuanLyThu/KeHoachChi")),
    authority: [ActionName.ThuQLThuTienTTVH],
    meta: {
      header: "Quản lý thu",
    },
  },
  {
    key: "capnhatthucte",
    path: "/cap-nhat-thuc-te",
    component: lazy(() => import("@pages/CapNhatThucTe")),
    authority: [ActionName.ChiCapNhatKetoan, ActionName.ThuCapNhatKT],
    meta: {
      header: "Cập nhật thực tế",
    },
  },
  {
    key: "quanlyphanquyen",
    path: "/quan-ly-phan-quyen",
    component: lazy(() => import("@pages/QuanLyPhanQuyen")),
    authority: [ActionName.QLPhanQuyen],
    meta: {
      header: "Quản lý phân quyền",
    },
  },

  {
    key: "baocaodongtien",
    path: "/bao-cao-dong-tien",
    component: lazy(() => import("@pages/BaoCaoDongTien")),
    authority: [ActionName.BaoCaoDongTien],
    meta: {
      header: "Báo cáo Theo dõi chi phí",
    },
  },
  {
    key: "pheduyet",
    path: "/phe-duyet",
    component: lazy(() => import("@pages/PheDuyet")),
    authority: [ActionName.ChiDuyetChitgd],
    meta: {
      header: "Phê duyệt",
    },
  },
  {
    key: "pheduyet",
    path: "/phe-duyet/:id",
    component: lazy(() => import("@pages/PheDuyetDetail")),
    authority: [ActionName.ChiDuyetChitgd],
    meta: {
      header: "CHI TIẾT YÊU CẦU",
      hasBack: true,
    },
  },
  {
    key: "pheduyet",
    path: "/phe-duyet/:id",
    component: lazy(() => import("@pages/PheDuyetDetail")),
    authority: [ActionName.ChiDuyetChitgd],
    meta: {
      header: "Phê duyệt",
    },
  },
  {
    key: "lichsuthongbao",
    path: "/lich-su-thong-bao",
    component: lazy(() => import("@pages/ThongBao")),
    authority: [],
    meta: {
      header: "Lịch sử thông báo",
    },
  },

  // error router
  {
    key: "notFound",
    path: `/404`,
    component: lazy(() => import("@pages/error/NotFound")),
    authority: [],
    meta: {
      layout: "blank",
      footer: false,
    },
  },
  {
    key: "Forbidden",
    path: `/forbidden`,
    component: lazy(() => import("@pages/error/Forbidden")),
    authority: [],
    meta: {
      layout: "blank",
      footer: false,
    },
  },
  {
    key: "Forbidden",
    path: `/access-denied`,
    component: lazy(() => import("@pages/error/Forbidden")),
    authority: [],
    meta: {
      layout: "blank",
      footer: false,
    },
  },
];
