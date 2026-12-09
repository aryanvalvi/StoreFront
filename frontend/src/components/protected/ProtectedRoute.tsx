import { Navigate } from "react-router-dom";
import { useAppSelector } from "../../ReduxStore/hook/ReduxCustomHook";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const authState = useAppSelector((state) => state.authReducer);

  // If still loading (shouldn't happen since Authinitializer handles it)
  if (authState.status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-700"></div>
      </div>
    );
  }

  // Check if user exists and has data
  if (!authState.user || !authState.user.data) {
    console.log("User not authenticated, redirecting to login");
    return <Navigate to="/login" replace />;
  }

  // User is authenticated, render the protected content
  return <>{children}</>;
};

export default ProtectedRoute;
