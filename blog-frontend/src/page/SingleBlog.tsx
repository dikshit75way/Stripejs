import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getBlogBySlug } from "../service/api";
import type { Blog } from "../types/blog";

const SingleBlog = () => {
  const { slug } = useParams<{ slug: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchBlog = async () => {
      try {
        const data = await getBlogBySlug(slug);
        setBlog(data);
      } catch (err) {
        console.error("Error fetching blog:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);


  console.log("blog in single Blog" , blog)

  if (loading) return <div className="container mt-5">Loading...</div>;
  if (!blog) return <div className="container mt-5">Blog not found</div>;
  
    const renderContent = (blocks: any[]) => {
    return blocks.map((block, i) => {
      if (block.type === "paragraph") {
        return <p key={i}>{block.children.map((c: any) => c.text).join("")}</p>;
      }
      // Add more cases if you have headings, lists, etc.
      return null;
    });
  };

  

  return (
    <div className="container mt-4" style={{ maxWidth: "800px" }}>
      <Link to="/" className="btn btn-link mb-3">
        &larr; Back to Blogs
      </Link>

      <h1 className="fw-bold mb-3">{blog.title}</h1>
        <div className="fs-5">{renderContent(blog.content)}</div>
    </div>
  );
};

export default SingleBlog;
