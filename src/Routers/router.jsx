import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../pages/Home/Home";
import Blogs from "../pages/Blogs/Blogs";
import BlogDetails from "../pages/BlogDetails/BlogDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      { path: "/blogs", element: <Blogs></Blogs> },
      { path: "/blog/:id", element: <BlogDetails></BlogDetails> },
      { path: "/about", element: <h2>about</h2> },
      { path: "/contact", element: <h2>contact</h2> },
    ],
  },
]);

export default router;
