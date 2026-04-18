import React, { useState } from "react";
import { blogs } from "../data/blogs";
import BlogCard from "../components/BlogCard";
import SearchBar from "../components/SearchBar";
import FeaturedBlog from "../components/FeaturedBlog";

const Home = ({ search = "" }) => {

  const featuredBlog = blogs[0];

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase()) ||
    blog.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* Hero */}
      {!search && <FeaturedBlog blog={featuredBlog} />}

      <h2 className="text-3xl font-bold mt-12 mb-6">
        Latest Blog Posts
      </h2>

      {/* ❗ Add this debug */}
      {filteredBlogs.length === 0 && (
        <p className="text-center">No blogs found</p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBlogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>

    </div>
  );
};

export default Home;