import Logo from "@/components/template/Logo";

import ScrollBar from "@/components/design/ScrollBar";
import {
  HEADER_HEIGHT_CLASS,
  SIDE_NAV_COLLAPSED_WIDTH,
  SIDE_NAV_WIDTH,
} from "@/constants";
import navigationConfig from "@/routes/navigation.config";
import { useAuthStore } from "@/store";
import { cn } from "@utils/cn";
import { useRef } from "react";
import VerticalMenuContent from "../VerticalMenuContent";
import s from "./style.module.css";
const sideNavStyle = {
  width: SIDE_NAV_WIDTH,
  minWidth: SIDE_NAV_WIDTH,
};

const sideNavCollapseStyle = {
  width: SIDE_NAV_COLLAPSED_WIDTH,
  minWidth: SIDE_NAV_COLLAPSED_WIDTH,
};

const SideNav = () => {
  const { pageConfig, user } = useAuthStore();

  const currentRouteKey = pageConfig?.pathName;
  const sideNavRef = useRef<HTMLDivElement>(null);
  const menuContent = (
    <VerticalMenuContent
      navigationTree={navigationConfig}
      routeKey={currentRouteKey || ""}
      userAuthority={user?.authority || []}
    />
  );
  return (
    <>
      <div>
        <div style={sideNavCollapseStyle}></div>
        <div
          ref={sideNavRef}
          style={sideNavStyle}
          className={cn("bg-white side-nav", s.root)}
        >
          <div className="side-nav-header">
            <Logo
              // mode={logoMode()}
              style={{ height: HEADER_HEIGHT_CLASS }}
              className={"px-3"}
            />
          </div>

          <div className={cn("side-nav-content", s.sideBarRoot)}>
            <ScrollBar autoHide>{menuContent}</ScrollBar>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideNav;
