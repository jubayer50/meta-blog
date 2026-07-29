import Banner from "../../Components/Banner/Banner";
import BlogList from "../../Components/Blogs/BlogList";

const Blogs = () => {
  return (
    <div className="max-w-7xl mx-auto px-3 my-16">
      <Banner></Banner>

      <BlogList></BlogList>
    </div>
  );
};

export default Blogs;
