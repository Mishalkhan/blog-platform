import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
  return (
    <Link to={`/blog/${blog.id}`}>
      <div className="relative rounded-xl overflow-hidden group cursor-pointer">

        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <Link
            to={`/category/${blog.category}`}
            className="text-xs bg-gray-800 px-2 py-1 rounded">
            {blog.category}
          </Link>

          <h2 className="text-lg font-semibold">
            {blog.title}
          </h2>
        </div>

      </div>
    </Link>
  );
};

export default BlogCard;