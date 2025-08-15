export const ActionName = {
  // admin
  QLCauHinh: "Quan_ly_cau_hinh",
  QLPhanQuyen: "Quan_ly_phan_quyen",
  QLThongBao: "Quan_ly_thong_bao",
  QLUser: "Quan_ly_user",
  QLCongNo: "Quan_ly_cong_no",
  QLCongNoChiTiet: "Quan_ly_cong_no_chitiet",

  // Phân quyền chức năng quản lý chi
  ChiNganSach: "[Chi]_ngansach_bp_chuyen_mon",
  ChiQLHDChuyenMon: "[Chi]_qlhd_bp_chuyen_mon",
  ChiQLHDTHUTUC: "[Chi]_qlhd_bp_thu_tuc",
  ChiHSThanhToan: "[Chi]_hs_thanhtoan_bp_thu_tuc",
  ChiKeHoacChi: "[Chi]_khchi_ke_toan",
  ChiDuyetChitgd: "[Chi]_duyet_chi_TGD",
  ChiCapNhatKetoan: "[Chi]_cap_nhat_ke_toan",

  // Phân quyền chức năng quản lý thu
  ThuNganSach: "[Thu]_ngan_sach_bp_chuyenmon",
  ThuTrienKhai: "[Thu]_trienkhai_bp_thutuc",
  ThuHSThanhToan: "[Thu]_hsthanhtoan_bpthutuc",
  ThuQLThuTienKT: "[Thu]_qlthu_ketoan",
  ThuQLThuTienTTVH: "[Thu]_qlthu_ttvh",
  ThuCapNhatKT: "[Thu]_capnhat_ketoan",

  // menu Báo cáo chi phí
  BaoCaoDongTien: "baocaodongtien",
};

export const FullAccessAction = Object.values(ActionName);
