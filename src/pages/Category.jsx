import { useParams } from "react-router-dom";
import { blogs } from "../data/blogs";
import BlogCard from "../components/BlogCard";

const Category = ({ search = "" }) => {

  const { category } = useParams();

  const filtered = blogs.filter(
    (blog) =>
      blog.category.includes(category) && 
      (blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      <h1 className="text-2xl font-bold mb-6 capitalize">
        {category} Blogs
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filtered.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}

      </div>

      {/* Pro Tip  */}
      {filtered.length === 0 && (
        <p className="text-gray-500 mt-6">
          No blogs found in this category.
        </p>
      )}

    </div>
  );
};

export default Category;