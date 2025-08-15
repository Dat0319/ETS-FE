import { useAuthStore } from "@/store";
import getDefaultPage from "@/utils/getDefaultPage";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const { isAuthenticated, user } = useAuthStore();
  const pathDefault = getDefaultPage(user?.authority);
  return isAuthenticated ? <Navigate to={pathDefault} /> : <Outlet />;
};

export default PublicRoute;
