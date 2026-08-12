import { useForm } from "react-hook-form";

const BlogEditPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 my-12">
      <h2 className="font-bold text-2xl mb-6">Update and Edit Your blogs</h2>

      <div className="max-w-3xl w-full">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-6 rounded-md shadow-md bg-white space-y-5"
        >
          <div>
            <label htmlFor="" className="font-bold block mb-2">
              Blog Title
            </label>
            <input
              {...register("blog_title", {
                required: "Blog title is required",
              })}
              required
              type="text"
              name="blog_title"
              placeholder="Enter blog title"
              className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
            />

            {errors.blog_title && (
              <p className="text-[12px] text-red-500">
                {errors.blog_title.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="" className="font-bold block mb-2">
              Blog Description
            </label>
            <textarea
              {...register("blog_description", {
                required: "Blog description is required.",
              })}
              required
              rows={3}
              name="blog_description"
              placeholder="Blog description"
              className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
            ></textarea>

            {errors.blog_description && (
              <p className="text-[12px] text-red-500">
                {errors.blog_description.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="" className="font-bold block mb-2">
              Author Name
            </label>
            <input
              {...register("author_name")}
              type="text"
              name="author_name"
              placeholder="Enter author name"
              className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
            />
          </div>

          <div>
            <label htmlFor="" className="font-bold block mb-2">
              Author Image URL
            </label>
            <input
              {...register("author_image")}
              type="text"
              name="author_image"
              placeholder="Enter author image URL"
              className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
            />
          </div>

          <div>
            <label htmlFor="" className="font-bold block mb-2">
              Blog Image URL
            </label>
            <input
              {...register("blog_image")}
              type="text"
              name="blog_image"
              placeholder="Enter blog image URL"
              className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
            />
          </div>

          <div>
            <button
              type="submit"
              className="w-full py-2 rounded-md bg-secondary text-white cursor-pointer"
            >
              Update Blogs
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogEditPage;
