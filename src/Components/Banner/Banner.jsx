import { Link } from "react-router";
import BgImage from "../../assets/blogs/blog-0.png";
import AuthorImage from "../../assets/authors/author-2.png";

const Banner = () => {
  return (
    <div className="">
      <div>
        <h2 className="text-3xl md:text-4xl font-semibold text-center">
          Meta Blog
        </h2>

        <div className="flex items-center justify-center gap-4 flex-wrap mt-2">
          <p className="hover:underline px-2.5 py-1 rounded-full hover:text-secondary bg-primary/10">
            <Link to={"/"}>Home</Link>
          </p>

          <p className="hover:underline px-2.5 py-1 rounded-full hover:text-secondary bg-primary/10">
            <Link to={"/add-blog"}>Add Blogs</Link>
          </p>

          <p className="hover:underline px-2.5 py-1 rounded-full hover:text-secondary bg-primary/10">
            <Link to={"/manage-blogs"}>Manage Blogs</Link>
          </p>
        </div>
      </div>

      <div className="mt-8">
        <div
          className="min-h-112.5 w-full bg-no-repeat bg-cover bg-center rounded-md flex items-end"
          style={{ backgroundImage: `url(${BgImage})` }}
        >
          <div className="p-7">
            <p className="bg-secondary px-2 py-0.5 rounded text-white w-fit">
              Technology
            </p>

            <div className="mt-5">
              <h2 className="text-2xl md:text-3xl font-semibold max-w-162 w-full text-white">
                The Impact of Technology on the Workplace: How Technology is
                Changing.
              </h2>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <img src={AuthorImage} alt="author" className="size-8" />

              <div className="flex items-center gap-3 text-white text-sm">
                <span>Tracy Wilson</span>
                <span>August 20 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
