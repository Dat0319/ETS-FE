import { CommonProps } from "@/types/common";
import { cn } from "@utils/cn";
import { forwardRef } from "react";
import { MenuContextProvider } from "./context/menuContext";

export interface MenuProps extends CommonProps {
  defaultActiveKeys?: Array<string>;
  defaultExpandedKeys?: Array<string>;
  menuItemHeight?: number;
  onSelect?: (eventKey: string, e: MouseEvent) => void;
  sideCollapsed?: boolean;
}

const Menu = forwardRef<HTMLElement, MenuProps>((props, ref) => {
  const {
    children,
    className,
    defaultActiveKeys = [],
    defaultExpandedKeys = [],
    menuItemHeight = 40,
    onSelect,
    sideCollapsed = false,
    ...rest
  } = props;

  const menuDefaultClass = "menu";

  const menuClass = cn(menuDefaultClass, className);

  return (
    <nav ref={ref} className={menuClass} {...rest}>
      <MenuContextProvider
        value={{
          onSelect,
          menuItemHeight,
          sideCollapsed,
          defaultExpandedKeys,
          defaultActiveKeys,
        }}
      >
        {children}
      </MenuContextProvider>
    </nav>
  );
});

Menu.displayName = "Menu";

export default Menu;
