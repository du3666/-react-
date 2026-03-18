import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout.tsx";
import { ManageLayout } from "../layouts/ManageLayout.tsx";
import { QuestionLayout } from "../layouts/QuestionLayout.tsx";
import { Home } from "../pages/Home.tsx";
import { Login } from "../pages/Login.tsx";
import { Register } from "../pages/Register.tsx";
import { NotFound } from "../pages/NotFound.tsx";
import { List } from "../pages/manage/List.tsx";
import { Trash } from "../pages/manage/Trash.tsx";
import { Star } from "../pages/manage/Star.tsx";

// 懒加载 Edit 和 Stat 页面
const Edit = lazy(() =>
  import("../pages/question/Edit/index.tsx").then((module) => ({
    default: module.Edit,
  })),
);
const Stat = lazy(() =>
  import("../pages/question/Stat/index.tsx").then((module) => ({
    default: module.Stat,
  })),
);

// 加载状态组件
const PageLoading = () => (
  <div style={{ textAlign: "center", padding: "50px" }}>加载中...</div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "manage",
        element: <ManageLayout />,
        children: [
          {
            path: "list",
            element: <List />,
          },
          {
            path: "star",
            element: <Star />,
          },
          {
            path: "trash",
            element: <Trash />,
          },
        ],
      },

      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "question",
    element: <QuestionLayout />,
    children: [
      {
        path: "edit/:id",
        element: (
          <Suspense fallback={<PageLoading />}>
            <Edit />
          </Suspense>
        ),
      },
      {
        path: "stat/:id",
        element: (
          <Suspense fallback={<PageLoading />}>
            <Stat />
          </Suspense>
        ),
      },
    ],
  },
]);
export default router;

//常用的路由常量
export const HOME_URL = "/";
export const LOGIN_URL = "/login";
export const REGISTER_URL = "/register";
export const MANAGE_INDEX_URL = "/manage/list";
export function isLoginOrRegister(url: string) {
  return url === LOGIN_URL || url === REGISTER_URL;
}
export function isNoNeedUserInfo(url: string) {
  return [HOME_URL, LOGIN_URL, REGISTER_URL].includes(url);
}
