import Banner from "../../Components/Banner/Banner";
import BlogList from "../../Components/Blogs/BlogList";
import NewsLatter from "../../Components/NewsLatter/NewsLatter";

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto px-3 my-16">
      <Banner></Banner>

      <BlogList></BlogList>

      <NewsLatter></NewsLatter>
    </div>
  );
};

export default Home;
