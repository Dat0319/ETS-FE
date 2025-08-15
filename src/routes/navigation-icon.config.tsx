import {
  BaocaoDongTienIcon,
  CatNhaThucTeIcon,
  ConfigIcon,
  PheDuyetIcon,
  QlChiIcon,
  QlThuIcon,
  QuanLyPhanQuyenIcon,
  ThongbaoIcon,
} from "@assets/icon/components";
export type NavigationIcons = Record<string, JSX.Element>;

const navigationIcon: NavigationIcons = {
  quanlychi: <QlChiIcon width={12} />,
  quanlythu: <QlThuIcon width={12} />,
  capnhatthuctu: <CatNhaThucTeIcon width={12} />,
  quanlyphanquyen: <QuanLyPhanQuyenIcon width={12} />,
  baocaodongtien: <BaocaoDongTienIcon width={12} />,
  pheduyet: <PheDuyetIcon width={12} />,
  lichsuthongbao: <ThongbaoIcon width={12} />,
  caidatcauhinh: <ConfigIcon width={12} />,
};

export default navigationIcon;
