import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../pages/Home/Home";
import Blogs from "../pages/Blogs/Blogs";
import BlogDetails from "../pages/BlogDetails/BlogDetails";
import About from "../pages/About/About";
import ContactPage from "../pages/Contact/Contact";
import AddBlogPage from "../pages/AddBlog/AddBlog";
import ManageBlogs from "../pages/ManageBlogls/ManageBlogs";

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
      { path: "/add-blog", element: <AddBlogPage></AddBlogPage> },
      { path: "/manage-blogs", element: <ManageBlogs></ManageBlogs> },
      { path: "/about", element: <About></About> },
      { path: "/contact", element: <ContactPage></ContactPage> },
    ],
  },
]);

export default router;
