import { useEffect, useState } from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../ReduxStore/hook/ReduxCustomHook";
import { authCheckFunction } from "../../ReduxStore/slices/login/LoginSlice";

interface AuthInitializerProps {
  children: React.ReactNode;
}

const Authinitializer = ({ children }: AuthInitializerProps) => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.authReducer);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        // Always check auth on mount (handles refresh)
        await dispatch(authCheckFunction()).unwrap();
      } catch (error) {
        console.log("Auth check failed or user not authenticated:", error);
      } finally {
        // Mark as initialized regardless of success/failure
        setIsInitialized(true);
      }
    };

    initAuth();
  }, [dispatch]);

  // Show loading screen while checking authentication
  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-teal-700 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default Authinitializer;
