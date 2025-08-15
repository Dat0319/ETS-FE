import PageContainer from "@/components/template/PageContainer";
import { useAuthStore } from "@/store";
import getDefaultPage from "@/utils/getDefaultPage";
import { Navigate, Route, Routes } from "react-router-dom";
import AppRoute from "./AppRoute";
import AuthorityGuard from "./AuthorityGuard";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import { protectedRoutes, publicRoutes } from "./routes.config";

const AllRoutes = () => {
  const { user } = useAuthStore();
  const pathDefault = getDefaultPage(user?.authority);
  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute />}>
        <Route path="/" element={<Navigate replace to={pathDefault} />} />
        {protectedRoutes.map((route, index) => (
          <Route
            key={route.key + index}
            path={route.path}
            element={
              <AuthorityGuard
                userAuthority={user?.authority}
                authority={route.authority}
              >
                <PageContainer {...route.meta}>
                  <AppRoute
                    routeKey={route.key}
                    component={route.component}
                    hasBack={route.meta?.hasBack}
                    header={route.meta?.header || ""}
                    layout={route.meta?.layout || "classic"}
                    {...route.meta}
                  />
                </PageContainer>
              </AuthorityGuard>
            }
          />
        ))}
        <Route path="*" element={<Navigate replace to="/404" />} />
      </Route>
      <Route path="/" element={<PublicRoute />}>
        {publicRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={
              <AppRoute
                routeKey={route.key}
                component={route.component}
                hasBack={route.meta?.hasBack}
                header={route.meta?.header || ""}
                layout={route.meta?.layout || "classic"}
                {...route.meta}
              />
            }
          />
        ))}
      </Route>
    </Routes>
  );
};

export default AllRoutes;
