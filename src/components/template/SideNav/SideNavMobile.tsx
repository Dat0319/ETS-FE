import { Logo } from "@/assets/icon/components";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/design/Dialog/Drawer";
import ScrollBar from "@/components/design/ScrollBar";
import navigationConfig from "@/routes/navigation.config";
import { useAuthStore } from "@/store";
import { cn } from "@/utils/cn";
import { AlignJustify, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import VerticalMenuContent from "../VerticalMenuContent";
import s from "./style.module.css";

const SideNavMobile = () => {
  const { pageConfig, user } = useAuthStore();
  const [isOpen, setOpen] = useState(false);
  const { pathname } = useLocation();
  // const [isOpen,setIsOpen] = use
  const currentRouteKey = pageConfig?.pathName;
  const menuContent = (
    <VerticalMenuContent
      navigationTree={navigationConfig}
      routeKey={currentRouteKey || ""}
      userAuthority={user?.authority || []}
    />
  );
  const onClose = () => setOpen(false);
  useEffect(() => {
    onClose();
  }, [pathname]);
  return (
    <div>
      <Drawer open={isOpen}>
        <DrawerTrigger asChild>
          <button className="btn" onClick={() => setOpen(!isOpen)}>
            <AlignJustify color="white" width={16} strokeWidth={2.5} />
          </button>
        </DrawerTrigger>
        <DrawerContent position="left">
          <DrawerHeader className="h-10 bg-[#2160A8] text-white flex flex-row justify-between items-center px-4">
            <DrawerTitle className="flex items-center text-white text-xs font-normal h-full gap-x-[10px]">
              <AlignJustify color="white" width={15} strokeWidth={2.5} /> Menu
            </DrawerTitle>
            <DrawerClose
              onClick={onClose}
              className="opacity-70 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none  disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
            >
              <X className="h-4 w-4" color="white" />
            </DrawerClose>
          </DrawerHeader>
          <div className={s.logoMobile}>
            <Logo
              // mode={logoMode()}
              width={63}
            />
            <div className="mt-3 font-bold">{user?.name}</div>
            <div className="mt-1">{user?.phone}</div>
          </div>
          <div className={cn("side-nav-content", s.sideBarRoot)}>
            <ScrollBar autoHide>{menuContent}</ScrollBar>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default SideNavMobile;
