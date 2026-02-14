import React, { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import PublicLayout from "./layouts/PublicLayout";
const Home = lazy(() => import("./pages/Home"));
const Detail = lazy(() => import("./pages/Detail"));
const Likes = lazy(() => import("./pages/Likes"));
const Saves = lazy(() => import("./pages/Saves"));
const Notfound = lazy(() => import("./pages/Notfound"));
function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <PublicLayout></PublicLayout>,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "likes",
          element: <Likes />,
        },
        {
          path: "saves",
          element: <Saves />,
        },
        {
          path: "detail/:id",
          element: <Detail />,
        },
        {
          path: "*",
          element: <Notfound />,
        },
      ],
    },
  ]);
  return <RouterProvider router={routes}></RouterProvider>;
}

export default App;
