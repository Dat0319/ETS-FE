import Button from "@/components/design/Button/Button";
import { ActionName } from "@/constants/actionName";
import { useAuthStore } from "@/store";
import { CommonProps } from "@/types/common";
import { cn } from "@/utils/cn";
import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

export const _tablistThu = [
  {
    path: "/quan-ly-thu/ngan-sach",
    label: "Ngân sách",
    ActionName: [ActionName.ThuNganSach],
  },
  {
    path: "/quan-ly-thu/ql-hop-dong",
    label: "Quản lý hợp đồng",
    ActionName: [ActionName.ThuTrienKhai, ActionName.ThuHSThanhToan],
  },
  {
    path: "/quan-ly-thu/hs-thanh-toan",
    label: "Hồ sơ thanh toán",
    ActionName: [ActionName.ThuQLThuTienKT],
  },
  {
    path: "/quan-ly-thu/ke-hoach-thu",
    label: "Kế hoạch thu",
    ActionName: [ActionName.ThuQLThuTienTTVH],
  },
];
const TabList = ({ className }: CommonProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const { user } = useAuthStore();
  const authority = user?.authority || [];
  useEffect(() => {
    if (
      ["/quan-ly-thu/ke-hoach-thu", "/quan-ly-thu/hs-thanh-toan"].includes(
        pathname,
      )
    ) {
      ref.current?.scroll(1000, 0);
    }
  }, [pathname]);
  return (
    <div ref={ref} className={cn("overflow-x-auto ", className)}>
      <div className={cn("flex gap-x-2.5 whitespace-nowrap")}>
        {_tablistThu?.map((item) => {
          const hasAccess = item.ActionName.some((role) =>
            authority.includes(role),
          );
          if (!hasAccess) {
            return null; // Skip if user doesn't have access to this tab item
          }
          return (
            <Link to={item.path} key={item.path}>
              <Button
                status="default"
                className={cn(
                  "text-[#B3B3B3] bg-white hover:bg-[#C0802B] active:bg-[#C0802B] hover:text-white active:text-white hover:border-none text-[10px] h-[25px] flex justify-center items-center",
                  {
                    "text-white bg-[#C0802B] border-none":
                      pathname === item.path,
                  },
                )}
              >
                {item.label}
              </Button>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default TabList;
