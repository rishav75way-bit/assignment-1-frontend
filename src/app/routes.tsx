import { createBrowserRouter, Navigate } from "react-router-dom";
import { AuthPage } from "../pages/AuthPage";
import { DashboardPage } from "../pages/DashboardPage";
import { AppLayout } from "../components/layout/AppLayout";
import { ProtectedRoute, PublicRoute } from "../context/AuthContext";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <Navigate to="/dashboard" replace /> },

      {
        path: "/auth",
        element: (
          <PublicRoute>
            <AuthPage />
          </PublicRoute>
        ),
      },

      {
        path: "/dashboard",
        element: (
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        ),
      },

      { path: "*", element: <Navigate to="/auth" replace /> },
    ],
  },
]);
