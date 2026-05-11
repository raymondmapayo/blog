import { lazy } from "react";

export const ClientRoutes = [
  {
    path: "/",
    component: lazy(() => import("../pages/client/LandingPage")),
  },
];
