import { NavLink } from "react-router-dom";
import SearchBar from "./SearchBar";
import { useState } from "react";

const mainCategories = ["history", "fiction", "mystery"];

const moreCategories = [
  "crime",
  "love",
  "classic",
  "magical",
  "english",
  "french",
  "american",
];

const Navbar = ({ search, setSearch }) => {
  return (
    <header className="border-b border-default bg-white z-50">
      <div className="container mx-2 flex items-center p-5">

        {/* Logo */}
        <NavLink to="/" className="text-xl font-bold">
          BlogSite
        </NavLink>

        <div className="w-1/3 h-10 mx-auto">
        <SearchBar search={search} setSearch={setSearch} />
        </div>
        <nav className="ml-auto flex items-center gap-6 ">

          {/* Home */}
          <NavLink to="/" onClick={() => setSearch("")}>
            All
          </NavLink>

          {/* Main Categories */}
          {mainCategories.map((cat) => (
            <NavLink
              key={cat}
              to={`/category/${cat}`}
              onClick={() => setSearch("")}   // ✅ ADD THIS
              className="capitalize hover:text-black"
            >
              {cat}
            </NavLink>
          ))}

          {/* Dropdown */}
          <div className="relative group">

            <button className="hover:text-black">
              More ▾
            </button>

            <div className="absolute text-center right-0 top-full hidden group-hover:block bg-white shadow-lg rounded w-40 z-50">

              {moreCategories.map((cat) => (
                <NavLink
                  key={cat}
                  to={`/category/${cat}`}
                  onClick={() => setSearch("")}   // ✅ ADD THIS
                  className="block px-4 py-2 capitalize hover:bg-gray-100"
                >
                  {cat}
                </NavLink>
              ))}

            </div>

          </div>

        </nav>

      </div>
    </header>
  );
};

export default Navbar;