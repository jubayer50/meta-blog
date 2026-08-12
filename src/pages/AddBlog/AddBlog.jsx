const AddBlogPage = () => {
  return (
    <div className="max-w-7xl px-4 mx-auto my-16">
      <h2 className="font-bold text-2xl mb-6">Add New Blog</h2>

      <div className="max-w-3xl w-full">
        <form className="p-6 rounded-md shadow-md bg-white space-y-3">
          <div>
            <label htmlFor="" className="font-bold block mb-2">
              Blog Title
            </label>
            <input
              required
              type="text"
              name="blog_title"
              placeholder="Enter blog title"
              className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
            />
          </div>

          <div>
            <label htmlFor="" className="font-bold block mb-2">
              Blog Description
            </label>
            <textarea
              required
              rows={3}
              name="blog_description"
              placeholder="Blog description"
              className="w-full rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 py-2"
            ></textarea>
          </div>

          <div>
            <label htmlFor="" className="font-bold block mb-2">
              Author Name
            </label>
            <input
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
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBlogPage;
