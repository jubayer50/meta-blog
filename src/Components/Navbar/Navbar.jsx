import { Link } from "react-router";
import MyNavLink from "./MyNavLink";
import { HiMenuAlt3 } from "react-icons/hi";
import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import Search from "../Search/Search";
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(false);

  const links = (
    <>
      <MyNavLink to={"/"}>Home</MyNavLink>
      <MyNavLink to={"/blogs"}>Blogs</MyNavLink>
      <MyNavLink to={"/about"}>About</MyNavLink>
      <MyNavLink to={"/about"}>About</MyNavLink>
      <MyNavLink to={"/contact"}>Contact</MyNavLink>
      <MyNavLink to={"/profile"}>profile</MyNavLink>
    </>
  );

  return (
    <nav className=" py-3 shadow">
      <div className="max-w-7xl mx-auto px-3">
        {/* for desktop */}
        <div className="flex items-center justify-between gap-10">
          <div>
            <Link to={"/"}>
              <img src="/logo.png" alt="logo" />
            </Link>
          </div>

          <ul className="hidden md:flex items-center gap-6">{links}</ul>

          <div className="hidden md:flex items-center gap-4">
            <Search></Search>

            <div
              onClick={() => setDark(!dark)}
              className={`bg-gray-300 px-1.5 py-1 rounded-full w-12 flex items-center ${dark ? "justify-end" : "justify-start"}`}
            >
              {dark ? (
                <MdDarkMode className="w-5 h-5"></MdDarkMode>
              ) : (
                <CiLight className="w-5 h-5"></CiLight>
              )}
            </div>
          </div>

          {/* for mobile */}
          <div className="md:hidden" onClick={() => setMenu(!menu)}>
            {!menu ? (
              <HiMenuAlt3 className="w-7 h-7" />
            ) : (
              <RxCross2 className="w-7 h-7" />
            )}
          </div>
        </div>

        {menu && (
          <div className="md:hidden flex justify-center text-center mt-5">
            <div>
              <ul className="space-y-3">{links}</ul>

              <div className="mt-5 text search flex items-center gap-4">
                <Search></Search>

                <div
                  onClick={() => setDark(!dark)}
                  className={`bg-gray-300 px-1.5 py-1 rounded-full w-12 flex items-center ${dark ? "justify-end" : "justify-start"}`}
                >
                  {dark ? (
                    <MdDarkMode className="w-5 h-5"></MdDarkMode>
                  ) : (
                    <CiLight className="w-5 h-5"></CiLight>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
