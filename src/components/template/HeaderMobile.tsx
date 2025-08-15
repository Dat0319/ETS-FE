import { CommonProps } from "@/types/common";
import { cn } from "@/utils/cn";
import type { ReactNode } from "react";

interface HeaderProps extends CommonProps {
  container?: boolean;
  headerEnd?: ReactNode;
  headerStart?: ReactNode;
  headerMiddle?: ReactNode;
}

const HeaderMobile = ({
  className,
  headerStart,
  headerMiddle,
  headerEnd,
}: HeaderProps) => {
  return (
    <header className={cn("header", className)}>
      <div className={cn("header-wrapper bg-[#2160A8] text-white", "h-10")}>
        <div className="flex justify-between items-center w-full">
          <div className="header-action header-action-start">{headerStart}</div>
          {headerMiddle && (
            <div className="header-action header-action-middle">
              {headerMiddle}
            </div>
          )}
          <div className="header-action header-action-end">{headerEnd}</div>
        </div>
      </div>
    </header>
  );
};

export default HeaderMobile;
