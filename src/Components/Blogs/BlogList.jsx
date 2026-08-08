import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";

const BlogList = () => {
  const [searchTerms] = useState("");
  const [blogsData, setBlogsData] = useState([]);
  const [showData, setShowData] = useState(6);

  useEffect(() => {
    fetch("blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogsData(data));
  }, []);

  const filterBlogs = blogsData.filter(
    (blog) =>
      blog.title.toLowerCase().includes(searchTerms.toLowerCase()) ||
      blog.author.name.toLowerCase().includes(searchTerms.toLowerCase()),
  );

  const handleShowMore = () => {
    setShowData((pre) => pre + 3);
  };

  return (
    <div className="mt-10 ">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filterBlogs.slice(0, showData).map((blog, i) => (
          <BlogCard key={i} blog={blog}></BlogCard>
        ))}
      </div>

      {showData < filterBlogs.length && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleShowMore}
            className="px-4.5 py-2 rounded-md text-white bg-secondary hover:bg-[#3755da]"
          >
            View More
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogList;
