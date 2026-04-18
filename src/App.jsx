import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";
import Category from "./pages/Category";
import Layout from "./components/Layout";

function App() {
  const [search, setSearch] = useState("");

  return (
    <Layout search={search} setSearch={setSearch}>
      <Routes>
        <Route path="/" element={<Home key={search} search={search} />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/category/:category" element={<Category key={search} search={search} />} />
      </Routes>
    </Layout>
  );
}

export default App;