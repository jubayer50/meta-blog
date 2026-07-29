import { Link } from "react-router";

const BlogCard = ({ blog }) => {
  console.log(blog);

  return (
    <div className="shadow p-4 bg-white rounded-md">
      <Link to={`/blog/${blog.id}`}>
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-48 object-cover hover:scale-102 overflow-hidden rounded-md transition-all duration-300"
        />
      </Link>

      <div className="mt-6">
        <p className="bg-secondary/10 rounded-md px-2.5 py-1 text-sm text-secondary w-fit">
          Technology
        </p>

        <Link to={`/blog/${blog.id}`}>
          <h2 className="font-semibold text-lg mt-3 hover:text-secondary transition-all duration-300">
            {blog.title}
          </h2>
        </Link>

        <p className="mt-2 text-gray-500">
          {`${blog.description.substring(0, 150)}`}...
        </p>

        <div className="mt-6 flex items-center gap-4">
          <img
            src={blog.author.image}
            alt={blog.author.image}
            className="size-10 rounded-full object-cover"
          />

          <div>
            <p>{blog.author.name}</p>
            <p className="text-sm">
              {blog.date
                ? new Date(blog?.date).toLocaleDateString()
                : new Date(blog.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
