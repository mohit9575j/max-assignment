import useAuthStore from "../store/auth.store";

export default function ProtectedRoute({ children, admin }) {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <h2>Please login first</h2>;
  }

  if (admin && user?.role !== "admin") {
    return <h2>Access Denied</h2>;
  }

  return children;
}
