import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";
import { getBlogs } from "../service/api";
import type { Blog } from "../types/blog";


const Home = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    getBlogs().then(setBlogs);
  }, []);

  return (
    <div className="container">
      <div className="row">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
};

export default Home;
