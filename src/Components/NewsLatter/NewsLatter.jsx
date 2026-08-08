const NewsLatter = () => {
  return (
    <div className="bg-[url('/src/assets/news-letter.png')] bg-no-repeat bg-cover rounded-md mt-20">
      <div className="py-12 bg-black/50 h-full flex items-center justify-center text-center rounded-md">
        <div className="space-y-3 p-3 ">
          <h2 className="text-2xl font-bold text-white">
            Sign in for our newsletter
          </h2>
          <p className="text-lg text-white">
            Get the latest news, updates, and offers straight to your inbox.
          </p>
          <button className="bg-white rounded-full px-6 py-2 cursor-pointer hover:bg-secondary hover:text-white duration-200 transition-all font-bold">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsLatter;
