import { CommonProps } from "@/types/common";
import { DropdownPlacement } from "@/types/placement";
import { cn } from "@utils/cn";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from "lucide-react";
import type { ReactNode } from "react";
import { forwardRef } from "react";

export interface DropdownToggleSharedProps {
  renderTitle?: ReactNode;
  placement?: DropdownPlacement;
  toggleClassName?: string;
}

interface DropdownToggleProps extends CommonProps, DropdownToggleSharedProps {
  disabled?: boolean;
  id?: string;
}

const DropdownToggleDefaultContent = ({
  placement,
  children,
}: {
  placement: DropdownPlacement;
  children: string | ReactNode;
}) => {
  if (placement && placement.includes("middle-start")) {
    return (
      <>
        {children}
        <ChevronRight />
      </>
    );
  }

  if (placement && placement.includes("middle-end")) {
    return (
      <>
        <ChevronLeft />
        {children}
      </>
    );
  }

  if (placement && placement.includes("top")) {
    return (
      <>
        {children}
        <ChevronUp />
      </>
    );
  }

  return (
    <>
      {children}
      <ChevronDown />
    </>
  );
};

const DropdownToggle = forwardRef<HTMLDivElement, DropdownToggleProps>(
  (props, ref) => {
    const {
      className,
      renderTitle,
      children,
      placement = "bottom-start",
      disabled,
      toggleClassName,
      ...rest
    } = props;

    const toggleClass = "dropdown-toggle";
    const disabledClass = "dropdown-toggle-disabled";

    const dropdownToggleClass = cn(
      toggleClass,
      className,
      toggleClassName,
      disabled && disabledClass,
    );

    const dropdownToggleDefaultClass = cn(
      dropdownToggleClass,
      "dropdown-toggle-default",
    );

    if (renderTitle) {
      return (
        <div className={dropdownToggleClass} {...rest} ref={ref}>
          {renderTitle}
        </div>
      );
    }

    return (
      <div ref={ref} className={dropdownToggleDefaultClass} {...rest}>
        <span className="flex items-center">
          <DropdownToggleDefaultContent placement={placement}>
            {children}
          </DropdownToggleDefaultContent>
        </span>
      </div>
    );
  },
);

DropdownToggle.displayName = "DropdownToggle";

export default DropdownToggle;
