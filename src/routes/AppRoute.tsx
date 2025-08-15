import { LayoutType } from "@/constants";
import { useAuthStore } from "@/store";
import type { ComponentType } from "react";
import { useCallback, useEffect } from "react";

export type AppRouteProps<T> = {
  component: ComponentType<T>;
  routeKey: string;
  header: string;
  layout: LayoutType;
  hasBack?: boolean; // Add hasBack prop to navigate back to previous page if true. Default is false.
};

const AppRoute = <T extends Record<string, unknown>>({
  component: Component,
  routeKey,
  layout = "classic",
  header = "HỆ THỐNG THEO DÕI CHI PHÍ",
  hasBack = false, // Add hasBack prop to navigate back to previous page if true. Default is false.
  ...props
}: AppRouteProps<T>) => {
  const { setPageConfig } = useAuthStore();

  const handleChangeRoute = useCallback(() => {
    setPageConfig({
      pathName: routeKey,
      layout: layout,
      title: header,
      hasBack: hasBack,
    });
  }, [setPageConfig, routeKey, header, layout, hasBack]);

  useEffect(() => {
    handleChangeRoute();
  }, [handleChangeRoute]);

  return <Component {...(props as T)} />;
};

export default AppRoute;
