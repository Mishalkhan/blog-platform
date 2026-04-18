import { useParams } from "react-router-dom";
import { blogs } from "../data/blogs";

const BlogDetail = () => {

  const { id } = useParams();

  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return <p className="text-center mt-10">Blog not found</p>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">

      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-96 object-cover rounded-lg"
      />

      <h1 className="text-3xl font-bold mt-6">
        {blog.title}
      </h1>

      <p className="text-gray-500 mt-2">
        {blog.author} • {blog.date}
      </p>

      {/* Categories */}
      <div className="flex gap-2 mt-3">
        {blog.category.map((cat) => (
          <span
            key={cat}
            className="text-sm bg-gray-200 px-2 py-1 rounded capitalize"
          >
            {cat}
          </span>
        ))}
      </div>

      <p className="mt-6 text-lg leading-relaxed">
        {blog.description}
      </p>

      {/* Blog Stats */}
      <div className="flex gap-6 mt-6 text-gray-600">

        <span>👍 {blog.reactions.likes}</span>

        <span>👎 {blog.reactions.dislikes}</span>

        <span>👁️ {blog.views} views</span>

      </div>

    </div>
  );
};

export default BlogDetail;