import { BellIcon, BellIconOutline } from "@/assets/icon/components";
import useResponsive from "@/hooks/useResponsive";
import { CommonProps } from "@/types/common";
import { cn } from "@/utils/cn";

interface Props extends CommonProps {
  // color?: string;
}
const NotificationHeader = ({ className }: Props) => {
  const { larger } = useResponsive();
  return (
    <div className={cn("relative cursor-pointer", className)}>
      {larger.md ? <BellIconOutline width={15} /> : <BellIcon width={15} />}
      <div className="absolute flex justify-center items-center -top-0.5 right-1.5 min-w-3 h-3 px-0.5 rounded-full bg-red-500 text-white text-[10px] leading-[10px] translate-x-full">
        99+
      </div>
    </div>
  );
};

export default NotificationHeader;
