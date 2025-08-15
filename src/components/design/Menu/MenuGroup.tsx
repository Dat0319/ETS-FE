import useUniqueId from "@/hooks/useUniqueId";
import { CommonProps } from "@/types/common";
import { cn } from "@utils/cn";
import type { ReactNode } from "react";
import { useContext } from "react";
import { GroupContextProvider } from "./context/groupContext";
import MenuContext from "./context/menuContext";

export interface MenuGroupProps extends CommonProps {
  label: string | ReactNode;
}

const MenuGroup = (props: MenuGroupProps) => {
  const { label, children, className } = props;

  const { sideCollapsed } = useContext(MenuContext);

  const menuGroupDefaultClass = "menu-group";
  const menuGroupClass = cn(menuGroupDefaultClass, className);

  const entityHeaderId = useUniqueId("entity-header-");

  return (
    <div className={menuGroupClass}>
      {label && !sideCollapsed && (
        <div className={cn("menu-title")} id={entityHeaderId}>
          {label}
        </div>
      )}
      <GroupContextProvider value={null}>
        <ul>{children}</ul>
      </GroupContextProvider>
    </div>
  );
};

MenuGroup.displayName = "MenuGroup";

export default MenuGroup;
