import { ActionName } from "@/constants/actionName";
import { NavigationTree } from "@/types/navigation";

export const NAV_ITEM_TYPE_TITLE = "title";
export const NAV_ITEM_TYPE_COLLAPSE = "collapse";
export const NAV_ITEM_TYPE_ITEM = "item";

const navigationConfig: NavigationTree[] = [
  {
    key: "quanlychi",
    path: "/quan-ly-chi",
    title: "Quản lý chi",
    icon: "quanlychi",
    type: NAV_ITEM_TYPE_ITEM,
    authority: [
      ActionName.ChiNganSach,
      ActionName.ChiQLHDChuyenMon,
      ActionName.ChiQLHDTHUTUC,
      ActionName.ChiHSThanhToan,
      ActionName.ChiKeHoacChi,
    ],
    subMenu: [],
  },
  /** Example purpose only, please remove */
  {
    key: "quanlythu",
    path: "/quan-ly-thu",
    title: "Quản lý thu",
    icon: "quanlythu",
    type: NAV_ITEM_TYPE_ITEM,
    authority: [
      ActionName.ThuNganSach,
      ActionName.ThuTrienKhai,
      ActionName.ThuHSThanhToan,
      ActionName.ThuQLThuTienKT,
      ActionName.ThuQLThuTienTTVH,
    ],
    subMenu: [],
  },
  {
    key: "capnhatthucte",
    path: "/cap-nhat-thuc-te",
    title: "Cập nhật thực tế",
    icon: "capnhatthuctu",
    type: NAV_ITEM_TYPE_ITEM,
    authority: [ActionName.ChiCapNhatKetoan, ActionName.ThuCapNhatKT],
    subMenu: [],
  },
  {
    key: "quanlyphanquyen",
    path: "/quan-ly-phan-quyen",
    title: "Quản lý phân quyền",
    icon: "quanlyphanquyen",
    type: NAV_ITEM_TYPE_ITEM,
    authority: [ActionName.QLPhanQuyen],
    subMenu: [],
  },
  {
    key: "baocaodongtien",
    path: "/bao-cao-dong-tien",
    title: "Báo cáo theo dõi chi phí",
    icon: "baocaodongtien",
    type: NAV_ITEM_TYPE_ITEM,
    authority: [ActionName.BaoCaoDongTien],
    subMenu: [],
  },
  {
    key: "pheduyet",
    path: "/phe-duyet",
    title: "Phê duyệt",
    icon: "pheduyet",
    type: NAV_ITEM_TYPE_ITEM,
    authority: [ActionName.ChiDuyetChitgd],
    subMenu: [],
  },
  {
    key: "lichsuthongbao",
    path: "/lich-su-thong-bao",
    title: "Lịch sử thông báo",
    icon: "lichsuthongbao",
    type: NAV_ITEM_TYPE_ITEM,
    authority: [],
    subMenu: [],
  },
  {
    key: "caidatcauhinh",
    path: "/cai-dat-cau-hinh",
    title: "Cài đặt cấu hình",
    icon: "caidatcauhinh",
    type: NAV_ITEM_TYPE_ITEM,
    authority: [ActionName.QLCauHinh],
    subMenu: [],
  },
];

export default navigationConfig;
