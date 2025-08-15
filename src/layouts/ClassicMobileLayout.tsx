import { ChevronLeft } from "@/assets/icon/components";
import HeaderMobile from "@/components/template/HeaderMobile";
import NotificationHeader from "@/components/template/NotificationHeader";
import SideNavMobile from "@/components/template/SideNav/SideNavMobile";
import { useAuthStore } from "@/store";
import { CommonProps } from "@/types/common";
import { useNavigate } from "react-router-dom";
interface Props extends CommonProps {}
const ClassicMobileLayout = ({ children }: Props) => {
  const { pageConfig } = useAuthStore();
  const navigate = useNavigate();
  const { title, hasBack } = pageConfig || {};
  return (
    <div className="app-layout-classic flex flex-auto flex-col">
      <div className="flex flex-col flex-auto ">
        <HeaderMobile
          className="shadow"
          headerMiddle={
            <h2 className="uppercase text-white font-bold text-xl">{title}</h2>
          }
          headerStart={
            hasBack ? (
              <ChevronLeft
                className="cursor-pointer"
                onClick={() => navigate(-1)}
                width={9}
                color="white"
              />
            ) : (
              <SideNavMobile />
            )
          }
          headerEnd={<NotificationHeader />}
        />
        <div className="h-full flex flex-auto flex-col">{children}</div>
      </div>
    </div>
  );
};

export default ClassicMobileLayout;
