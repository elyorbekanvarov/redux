import React, { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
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
      element: <PublicLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: "likes", element: <Likes /> },
        { path: "saves", element: <Saves /> },
        { path: "detail/:id", element: <Detail /> },
        { path: "*", element: <Notfound /> },
      ],
    },
  ]);

  return (
    <Suspense fallback={<div className="text-center mt-20">Loading...</div>}>
      <RouterProvider router={routes} />
    </Suspense>
  );
}

export default App;
