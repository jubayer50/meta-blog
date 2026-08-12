import { useEffect, useState } from "react";
import { Link } from "react-router";

const ManageBlogs = () => {
  const [blogs, serBlogs] = useState([]);
  useEffect(() => {
    fetch("blogs.json")
      .then((res) => res.json())
      .then((data) => serBlogs(data));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 my-16">
      <h2 className="text-2xl font-bold mb-5">Manage Blogs</h2>

      {blogs.length === 0 && (
        <div className="mt-5 text-center bg-gray-200 py-4 ">
          <p>Data is not found</p>
        </div>
      )}

      {blogs.length > 0 && (
        <div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-100 border-b border-slate-600">
                <th className="p-4">Title</th>
                <th className="p-4">Author</th>
                <th className="p-4">Date</th>
                <th className="p-4">action</th>
              </tr>
            </thead>

            <tbody>
              {blogs.map((blog, index) => (
                <tr key={index} className="border-b border-slate-600">
                  <td className="p-4">
                    {index + 1}. {blog.title}
                  </td>
                  <td className="p-4">{blog.author.name}</td>
                  <td className="p-4">
                    {blog.date
                      ? new Date(blog?.date).toLocaleDateString()
                      : new Date(blog.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-4 flex items-center gap-3">
                    <Link to={`/blogs/${blog._id}`}>
                      <button className="px-3 py-1.5 rounded-md bg-gray-200 cursor-pointer text-black">
                        View
                      </button>
                    </Link>

                    <Link to={`/blogs/edit/${blog._id}`}>
                      <button className="px-3 py-1.5 rounded-md bg-secondary cursor-pointer text-white">
                        Update
                      </button>
                    </Link>

                    <Link>
                      <button className="px-3 py-1.5 rounded-md bg-red-500 cursor-pointer text-white">
                        Delete
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageBlogs;
