import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        index: true,
        element: <h2>Home</h2>,
      },
      { path: "/blogs", element: <h2>blogs</h2> },
      { path: "/about", element: <h2>about</h2> },
      { path: "/contact", element: <h2>contact</h2> },
    ],
  },
]);

export default router;
