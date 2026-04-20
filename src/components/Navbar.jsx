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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-default bg-white relative z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="text-xl font-bold">
          BlogSite
        </NavLink>

        {/* Hamburger Button (Mobile only) */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center w-full">

          <div className="w-1/3 h-10 mx-auto">
            <SearchBar search={search} setSearch={setSearch} />
          </div>

          <nav className="ml-auto flex items-center gap-6">
          <NavLink to="/" onClick={() => setSearch("")}>
            All
          </NavLink>
          

          {mainCategories.map((cat) => (
            <NavLink
              key={cat}
              to={`/category/${cat}`}
              onClick={() => setSearch("")}
              className="capitalize"
            >
              {cat}
            </NavLink>
          ))}

          {/* Dropdown */}
          <div className="relative group">
            <button>More ▾</button>
            <div className="absolute right-0 top-full hidden group-hover:block bg-white shadow rounded w-40">
              {moreCategories.map((cat) => (
                <NavLink
                  key={cat}
                  to={`/category/${cat}`}
                  onClick={() => setSearch("")}
                  className="block px-4 py-2 capitalize hover:bg-gray-100"
                >
                  {cat}
                </NavLink>
              ))}
            </div>
          </div>
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
     {menuOpen && (
  <div className="md:hidden bg-white border-t px-4 py-4">

    {/* Search */}
    <SearchBar search={search} setSearch={setSearch} />

    {/* Links */}
    <div className="flex flex-col mt-4">

      <NavLink
        to="/"
        onClick={() => { setSearch(""); setMenuOpen(false); }}
        className="py-2"
      >
        All
      </NavLink>

      {/* Main Categories */}
      {mainCategories.map((cat) => (
        <NavLink
          key={cat}
          to={`/category/${cat}`}
          onClick={() => { setSearch(""); setMenuOpen(false); }}
          className="py-2 capitalize"
        >
          {cat}
        </NavLink>
      ))}

      {/* More Categories (WITHOUT DROPDOWN) */}
      {moreCategories.map((cat) => (
        <NavLink
          key={cat}
          to={`/category/${cat}`}
          onClick={() => { setSearch(""); setMenuOpen(false); }}
          className="py-2 capitalize"
        >
          {cat}
        </NavLink>
      ))}

    </div>
  </div>
)}
    </header>
  );
};

export default Navbar;