import ScrollBar from "@/components/design/ScrollBar";
import { Loading } from "@/components/shared";
import { LAYOUT_TYPE_BLANK, LAYOUT_TYPE_CLASSIC } from "@/constants";
import { useAuthStore } from "@/store";
import { Suspense, lazy, useMemo } from "react";
const layouts = {
  [LAYOUT_TYPE_CLASSIC]: lazy(() => import("./ClassicLayout")),
  [LAYOUT_TYPE_BLANK]: lazy(() => import("./BlankLayout")),
};

const Layout = () => {
  const { isAuthenticated, pageConfig } = useAuthStore();
  const layoutType = pageConfig?.layout;
  const AppLayout = useMemo(() => {
    if (isAuthenticated) {
      return layouts[layoutType as keyof typeof layouts];
    }
    return lazy(() => import("./AuthLayout"));
  }, [isAuthenticated, layoutType]);

  return (
    <Suspense
      fallback={
        <div className="flex flex-auto flex-col h-[100vh]">
          <Loading loading={true} />
        </div>
      }
    >
      <ScrollBar style={{ height: "100vh", width: "100vw" }} autoHide>
        <AppLayout />
      </ScrollBar>
    </Suspense>
  );
};

export default Layout;
