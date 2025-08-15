import { CommonProps } from "@/types/common";
import { cn } from "@utils/cn";
import type { ReactNode } from "react";

interface HeaderProps extends CommonProps {
  headerStart?: ReactNode;
  headerEnd?: ReactNode;
  headerMiddle?: ReactNode;
  container?: boolean;
}

const Header = (props: HeaderProps) => {
  const { headerStart, headerEnd, headerMiddle, className, container } = props;

  return (
    <header className={cn("header", className)}>
      <div
        className={cn(
          "header-wrapper",
          "h-[60px]",
          container && "container mx-auto",
        )}
      >
        <div className="header-action header-action-start">{headerStart}</div>
        {headerMiddle && (
          <div className="header-action header-action-middle">
            {headerMiddle}
          </div>
        )}
        <div className="header-action header-action-end">{headerEnd}</div>
      </div>
    </header>
  );
};

export default Header;
