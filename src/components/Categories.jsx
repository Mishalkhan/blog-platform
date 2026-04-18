import { Link } from "react-router-dom";
import { categories } from "../data/blogs";

const Categories = () => {
  return (
    <div className="mb-10">

      <h2 className="text-2xl font-bold mb-4">
        Browse Categories
      </h2>

      <div className="flex flex-wrap gap-4">

        {categories.map((cat) => (
          <Link
            key={cat}
            to={`/category/${cat}`}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
          >
            {cat}
          </Link>
        ))}

      </div>

    </div>
  );
};

export default Categories;