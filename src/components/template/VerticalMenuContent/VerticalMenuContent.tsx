import { useEffect, useState } from "react";

import Menu from "@/components/design/Menu";
import AuthorityCheck from "@/components/shared/AuthorityCheck";
import useMenuActive from "@/hooks/useMenuActive";
import {
  NAV_ITEM_TYPE_COLLAPSE,
  NAV_ITEM_TYPE_ITEM,
  NAV_ITEM_TYPE_TITLE,
} from "@/routes/navigation.config";
import { NavigationTree } from "@/types/navigation";
import VerticalCollapsedMenuItem from "./VerticalCollapsedMenuItem";
import VerticalSingleMenuItem from "./VerticalSingleMenuItem";

export interface VerticalMenuContentProps {
  collapsed?: boolean;
  routeKey: string;
  navigationTree?: NavigationTree[];
  userAuthority: string[];
  onMenuItemClick?: () => void;
}

const { MenuGroup } = Menu;

const VerticalMenuContent = (props: VerticalMenuContentProps) => {
  const {
    collapsed,
    routeKey,
    navigationTree = [],
    userAuthority = [],
    onMenuItemClick,
  } = props;

  const [defaulExpandKey, setDefaulExpandKey] = useState<string[]>([]);

  const { activedRoute } = useMenuActive(navigationTree, routeKey);

  useEffect(() => {
    if (defaulExpandKey.length === 0 && activedRoute?.parentKey) {
      setDefaulExpandKey([activedRoute?.parentKey]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activedRoute?.parentKey]);

  const handleLinkClick = () => {
    onMenuItemClick?.();
  };

  const getNavItem = (nav: NavigationTree) => {
    if (nav.subMenu.length === 0 && nav.type === NAV_ITEM_TYPE_ITEM) {
      return (
        <VerticalSingleMenuItem
          key={nav.key}
          nav={nav}
          sideCollapsed={collapsed}
          userAuthority={userAuthority}
          onLinkClick={handleLinkClick}
        />
      );
    }

    if (nav.subMenu.length > 0 && nav.type === NAV_ITEM_TYPE_COLLAPSE) {
      return (
        <VerticalCollapsedMenuItem
          key={nav.key}
          nav={nav}
          sideCollapsed={collapsed}
          userAuthority={userAuthority}
          onLinkClick={onMenuItemClick}
        />
      );
    }

    if (nav.type === NAV_ITEM_TYPE_TITLE) {
      if (nav.subMenu.length > 0) {
        return (
          <AuthorityCheck
            key={nav.key}
            userAuthority={userAuthority}
            authority={nav.authority}
          >
            <MenuGroup label={nav.title}>
              {nav.subMenu.map((subNav) =>
                subNav.subMenu.length > 0 ? (
                  <VerticalCollapsedMenuItem
                    key={subNav.key}
                    nav={subNav}
                    sideCollapsed={collapsed}
                    userAuthority={userAuthority}
                    onLinkClick={onMenuItemClick}
                  />
                ) : (
                  <VerticalSingleMenuItem
                    key={subNav.key}
                    nav={subNav}
                    sideCollapsed={collapsed}
                    userAuthority={userAuthority}
                    onLinkClick={onMenuItemClick}
                  />
                ),
              )}
            </MenuGroup>
          </AuthorityCheck>
        );
      } else {
        <MenuGroup label={nav.title} />;
      }
    }
  };

  return (
    <Menu
      sideCollapsed={collapsed}
      defaultActiveKeys={activedRoute?.key ? [activedRoute.key] : []}
      defaultExpandedKeys={defaulExpandKey}
    >
      {navigationTree.map((nav) => getNavItem(nav))}
    </Menu>
  );
};

export default VerticalMenuContent;
