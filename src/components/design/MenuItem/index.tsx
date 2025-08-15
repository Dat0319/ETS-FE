import { CommonProps } from "@/types/common";
import { cn } from "@utils/cn";
import type { ElementType } from "react";
import { forwardRef } from "react";

export interface MenuItemProps extends CommonProps {
  asElement?: ElementType;
  id?: string;
  disabled?: boolean;
  eventKey?: string;
  isActive?: boolean;
  menuItemHeight?: string | number;
  onSelect?: (eventKey: string, e: MouseEvent) => void;
}

const MenuItem = forwardRef<HTMLElement, MenuItemProps>((props, ref) => {
  const {
    asElement: Component = "div",
    children,
    className,
    disabled,
    eventKey,
    isActive,
    menuItemHeight = 35,
    onSelect,
    style,
    ...rest
  } = props;

  const menuItemActiveClass = `menu-item-active`;
  const menuItemHoverClass = `menu-item-hoverable`;
  const disabledClass = "menu-item-disabled";
  const menuItemClass = cn(
    "menu-item",
    isActive && menuItemActiveClass,
    disabled && disabledClass,
    !disabled && menuItemHoverClass,
    className,
  );

  const handleOnClick = (e: MouseEvent) => {
    if (onSelect) {
      onSelect(eventKey as string, e);
    }
  };

  return (
    <Component
      ref={ref}
      className={menuItemClass}
      style={{ height: `${menuItemHeight}px`, ...style }}
      onClick={handleOnClick}
      {...rest}
    >
      {children}
    </Component>
  );
});

MenuItem.displayName = "BaseMenuItem";

export default MenuItem;
