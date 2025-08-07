import { useAuth } from "@/lib/auth.tsx";
import { Navigate, Outlet } from "react-router-dom";

const CustomerProtectedRoute = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || user?.role !== 'customer') {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
};

export default CustomerProtectedRoute;
