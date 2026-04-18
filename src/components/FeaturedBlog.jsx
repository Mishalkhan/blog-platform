import { Link } from "react-router-dom";

const FeaturedBlog = ({ blog }) => {
  return (
    <div className="relative rounded-xl overflow-hidden mb-10">

      <img
        src="../img.jpg"
        alt={blog.title}
        className="w-full h-[400px] object-cover"
      />

      <div className="absolute inset-0 bg-black/40"></div>

      <div className="absolute bottom-6 left-6 text-white">

        <p className="text-sm">
          End your day with a great blog
        </p>

        <h2 className="text-3xl font-bold mb-7 mt-3">
          Discover Interesting Blogs
        </h2>
        
      </div>

    </div>
  );
};

export default FeaturedBlog;