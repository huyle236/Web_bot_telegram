import React from "react";
import ReactDOM from "react-dom/client";
import { Navigate, RouterProvider, createBrowserRouter } from "react-router-dom";
import { RequireAdminAuth } from "./components/admin/RequireAdminAuth";
import { AdminLayout } from "./layouts/AdminLayout";
import { PublicLayout } from "./layouts/PublicLayout";
import { AdminApartmentsPage } from "./pages/admin/AdminApartmentsPage";
import { AdminBrokersPage } from "./pages/admin/AdminBrokersPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminLoginPage } from "./pages/admin/AdminLoginPage";
import { AdminSettingsPage } from "./pages/admin/AdminSettingsPage";
import { ApartmentListPage } from "./pages/public/ApartmentListPage";
import { MapPage } from "./pages/public/MapPage";
import { NearbyPage } from "./pages/public/NearbyPage";
import { NotificationsPage } from "./pages/public/NotificationsPage";
import { SavedPage } from "./pages/public/SavedPage";
import "./styles.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <Navigate to="/apartments" replace /> },
      { path: "apartments", element: <ApartmentListPage /> },
      { path: "map", element: <MapPage /> },
      { path: "nearby", element: <NearbyPage /> },
      { path: "saved", element: <SavedPage /> },
      { path: "notifications", element: <NotificationsPage /> },
    ],
  },
  { path: "/admin/login", element: <AdminLoginPage /> },
  {
    path: "/admin",
    element: <RequireAdminAuth />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <Navigate to="/admin/dashboard" replace /> },
          { path: "dashboard", element: <AdminDashboardPage /> },
          { path: "apartments", element: <AdminApartmentsPage /> },
          { path: "brokers", element: <AdminBrokersPage /> },
          { path: "settings", element: <AdminSettingsPage /> },
        ],
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
