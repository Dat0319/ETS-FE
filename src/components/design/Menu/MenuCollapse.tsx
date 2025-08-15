import { CommonProps } from "@/types/common";
import { cn } from "@utils/cn";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";
import { useContext, useEffect, useState } from "react";
import { CollapseContextProvider } from "./context/collapseContext";
import MenuContext from "./context/menuContext";

export interface MenuCollapseProps extends CommonProps {
  eventKey?: string;
  expanded?: boolean;
  label?: string | ReactNode;
  onToggle?: (expanded: boolean, e: MouseEvent<HTMLDivElement>) => void;
}

const MenuCollapse = (props: MenuCollapseProps) => {
  const {
    children,
    className,
    eventKey,
    expanded = false,
    label = null,
    onToggle,
  } = props;

  const [isExpanded, setIsExpanded] = useState(expanded);

  const { menuItemHeight, sideCollapsed, defaultExpandedKeys } =
    useContext(MenuContext);

  useEffect(() => {
    if ((defaultExpandedKeys as string[]).includes(eventKey as string)) {
      setIsExpanded(true);
    }
    if (expanded !== isExpanded) {
      setIsExpanded(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded, onToggle, eventKey, defaultExpandedKeys]);

  const toggleCollapse = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof onToggle === "function") {
      onToggle(!isExpanded, e);
    }
    setIsExpanded(!isExpanded);
  };

  const getChildrenHeight = () => {
    let height: string | number = 0;
    if (isExpanded && children && (children as ReactNode[]).length) {
      height = (children as ReactNode[]).length * (menuItemHeight || 0);
    }
    if (isExpanded && children && !(children as ReactNode[]).length) {
      height = menuItemHeight || 0;
    }
    return height;
  };

  const menuCollapseItemClass = cn("menu-collapse-item", className);

  return (
    <div className="menu-collapse">
      <div
        className={menuCollapseItemClass}
        role="presentation"
        onClick={toggleCollapse}
      >
        <span className="flex items-center">{label}</span>
        <motion.span
          className="text-lg mt-1"
          initial={{ transform: "rotate(0deg)" }}
          animate={{
            transform: isExpanded ? "rotate(-180deg)" : "rotate(0deg)",
          }}
          transition={{ duration: 0.15 }}
        >
          {sideCollapsed ? null : <ChevronDown />}
        </motion.span>
      </div>
      <CollapseContextProvider value={isExpanded}>
        <motion.ul
          className={"ml-5"}
          initial={{ opacity: 0, height: 0, overflow: "hidden" }}
          animate={{
            opacity: isExpanded ? 1 : 0,
            height: isExpanded ? getChildrenHeight() : 0,
          }}
          transition={{ duration: 0.15 }}
        >
          {children}
        </motion.ul>
      </CollapseContextProvider>
    </div>
  );
};

MenuCollapse.displayName = "MenuCollapse";

export default MenuCollapse;
