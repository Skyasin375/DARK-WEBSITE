import React, { useEffect, createContext, useContext } from "react";
import { useGetMe, setAuthTokenGetter } from "@workspace/api-client-react";
import { useLocation } from "wouter";

setAuthTokenGetter(() => localStorage.getItem("ff_token"));

type AuthContextType = {
  isAuthenticated: boolean;
  isLoading: boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isLoading: true,
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: user, isLoading } = useGetMe();
  const isAuthenticated = !!user;

  const logout = () => {
    localStorage.removeItem("ff_token");
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function ProtectedRoute({
  children,
  adminOnly = false,
}: {
  children: React.ReactNode;
  adminOnly?: boolean;
}) {
  const { isAuthenticated, isLoading } = useAuth();
  const [_, setLocation] = useLocation();
  const { data: user } = useGetMe();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      setLocation("/login");
      return;
    }
    if (adminOnly && user?.role !== "admin") {
      setLocation("/dashboard");
      return;
    }
    // Redirect admin away from user pages to admin panel
    if (!adminOnly && user?.role === "admin") {
      setLocation("/admin/dashboard");
      return;
    }
  }, [isLoading, isAuthenticated, setLocation, adminOnly, user]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) return null;
  if (adminOnly && user?.role !== "admin") return null;
  if (!adminOnly && user?.role === "admin") return null;

  return <>{children}</>;
}
