import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, loading, configured } = useAuth();
  if (loading)
    return (
      <div className="screen-loader">
        <div className="spinner" />
        <span>Restoring your workspace…</span>
      </div>
    );
  if (!configured)
    return <Navigate to="/login" replace state={{ setupRequired: true }} />;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
