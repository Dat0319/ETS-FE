import type { Route } from "@/types/routes";
import { lazy } from "react";
const authRoute: Route[] = [
  {
    key: "signIn",
    path: `/sign-in`,
    component: lazy(() => import("@pages/auth/Login")),
    authority: [],
  },
  {
    key: "signUp",
    path: `/sign-up`,
    component: lazy(() => import("@pages/auth/Login")),
    authority: [],
  },
  {
    key: "forgotPassword",
    path: `/forgot-password`,
    component: lazy(() => import("@pages/auth/Login")),
    authority: [],
  },
  {
    key: "resetPassword",
    path: `/reset-password`,
    component: lazy(() => import("@pages/auth/Login")),
    authority: [],
  },
  {
    key: "auth",
    path: `/auth`,
    component: lazy(() => import("@pages/auth/Authorize")),
    authority: [],
    meta: {
      layout: "blank",
    },
  },
  // error router
  {
    key: "notFound",
    path: `/404`,
    component: lazy(() => import("@pages/error/NotFound")),
    authority: [],
    meta: {
      layout: "blank",
    },
  },
  {
    key: "Forbidden",
    path: `/forbidden`,
    component: lazy(() => import("@pages/error/Forbidden")),
    authority: [],
    meta: {
      layout: "blank",
    },
  },
];

export default authRoute;
