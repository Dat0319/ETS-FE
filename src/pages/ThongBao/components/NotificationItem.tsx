import { BellIconOutline } from "@/assets/icon/components";
import Button from "@/components/design/Button/Button";
import { cn } from "@/utils/cn";
import { ChevronsRight, Clock5 } from "lucide-react";
type Props = {
  read?: boolean;
};
const NotificationItem = ({ read }: Props) => {
  return (
    <div
      className={cn(
        "border rounded",
        read ? "bg-white" : "bg-[#4486D010] border-[#4486D010]",
      )}
    >
      <div className="  box-pacing flex gap-x-2 items-start">
        <div
          className={cn(
            "relative w-[30px] h-[30px] rounded-full  flex justify-center items-center",
            !read ? "bg-white" : "bg-[#4486D010]",
          )}
        >
          <BellIconOutline fill="#2160A8" width={12} color="#2160A8" />

          {!read && (
            <span className="absolute top-2 right-2.5 w-1 h-1 rounded-full bg-red-500"></span>
          )}
        </div>
        <div className="flex flex-col flex-1">
          <p>
            Bạn có yêu cầu “Thanh toán các khoản chi phí Tháng 3 năm 2024” cần
            phê duyệt
          </p>
          <span className="text-text-secondary font-light mt-1 mb-2 flex gap-x-1 items-center">
            <Clock5 width={10} /> 25/10/2023
          </span>

          <Button
            status="primary"
            className="w-30 text-nowrap"
            rightIcon={<ChevronsRight />}
          >
            {" "}
            Xem chi tiết
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationItem;
