import { createBrowserRouter } from "react-router-dom";
import Dashboard from "@/pages/dashboard/index";
import MainLayout from "@/layouts/main-layout";
import Profile from "../pages/profile/profile";
import Tables from "../pages/tables/index";
import Notifications from "../pages/notifications/index";
import Subscriptions from "../pages/subscriptions/index";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "profile", element: <Profile /> },
      { path: "tables", element: <Tables /> },
      { path: "notifications", element: <Notifications /> },
      { path: "subscriptions", element: <Subscriptions /> },
    ],
  },
]);

export default router;