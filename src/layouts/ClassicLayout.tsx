import Header from "@/components/template/Header";
import NotificationHeader from "@/components/template/NotificationHeader";
import SideNav from "@/components/template/SideNav/SideNav";
import UserDropdown from "@/components/template/UserDropdown";
import useResponsive from "@/hooks/useResponsive";
import Page from "@/pages";
import ClassicMobileLayout from "./ClassicMobileLayout";

const HeaderActionsMiddle = () => {
  return (
    <>
      <h2 className="uppercase font-bold text-lg">HỆ THỐNG THEO DÕI CHI PHÍ</h2>
    </>
  );
};
const HeaderActionsEnd = () => {
  return (
    <div className="flex gap-x-2 items-center">
      <NotificationHeader className="text-text-primary" />
      <UserDropdown hoverable={false} />
    </div>
  );
};
const ClassicLayout = () => {
  const { larger, smaller } = useResponsive();
  return (
    <>
      {larger.md && (
        <div className="flex app-layout-classic flex-auto flex-col">
          <div className="flex flex-auto min-w-0">
            <SideNav />
            <div className="flex flex-col flex-auto min-h-screen min-w-0 relative w-full">
              <Header
                className="shadow"
                // headerStart={<Logo type={'streamline'} />}
                headerEnd={<HeaderActionsEnd />}
                headerMiddle={<HeaderActionsMiddle />}
              />
              <div className="h-full flex flex-auto flex-col">
                <Page />
              </div>
            </div>
          </div>
        </div>
      )}
      {smaller.md && (
        <div className="w-full">
          <ClassicMobileLayout>
            <Page />
          </ClassicMobileLayout>
        </div>
      )}
    </>
  );
};

export default ClassicLayout;
