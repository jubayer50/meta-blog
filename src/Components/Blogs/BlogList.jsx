import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";

const BlogList = () => {
  const [blogsData, setBlogsData] = useState([]);

  useEffect(() => {
    fetch("blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogsData(data));
  }, []);

  return (
    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogsData.map((blog, i) => (
        <BlogCard key={i} blog={blog}></BlogCard>
      ))}
    </div>
  );
};

export default BlogList;
