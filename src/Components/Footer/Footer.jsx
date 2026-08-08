import { Link } from "react-router";

const Footer = () => {
  return (
    <div className="bg-accent py-10">
      <div className="max-w-7xl px-3 mx-auto text-primary">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
          {/* about */}
          <div>
            <h2 className="font-semibold text-2xl">About</h2>
            <p className="mt-1">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit
              ratione delectus corporis aliquam quidem aliquid quam.
            </p>

            <div className="mt-4">
              <p className="">
                <strong>Email:</strong> info@meta.com
              </p>
              <p className="">
                <strong>Phone:</strong> +8899955774
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-semibold">Quick links</h2>
            <ul className="mt-2 space-y-1">
              <li>
                <Link to={"#"}>Home</Link>
              </li>
              <li>
                <Link to={"#"}>Contact</Link>
              </li>
              <li>
                <Link to={"#"}>Blogs</Link>
              </li>
              <li>
                <Link to={"#"}>Author</Link>
              </li>
              <li>
                <Link to={"#"}>About</Link>
              </li>
            </ul>
          </div>

          {/* Category */}
          <div>
            <h2 className="font-semibold">Category</h2>
            <ul className="mt-2 space-y-1">
              <li>
                <Link to={"#"}>Lifestyle</Link>
              </li>
              <li>
                <Link to={"#"}>Technology</Link>
              </li>
              <li>
                <Link to={"#"}>Travel</Link>
              </li>
              <li>
                <Link to={"#"}>Business</Link>
              </li>
              <li>
                <Link to={"#"}>Economy</Link>
              </li>
            </ul>
          </div>

          {/* form */}
          <div className="bg-white px-4 py-2 rounded-md flex items-center justify-center text-center">
            <div>
              <p className="font-semibold text-lg">Weekly Newsletter</p>
              <p>Get newsletter, update via email</p>
              <form className="space-y-2 mt-2">
                <input
                  type="text"
                  className="p-2 rounded-md border w-full"
                  placeholder="Enter your email"
                />
                <button className="bg-secondary w-full rounded-md py-2 font-medium text-white cursor-pointer">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
