import type { FC } from "react";
import type { Blog } from "../types/blog";
import { Link } from "react-router-dom";

interface Props {
  blog: Blog;
}

const BlogCard: FC<Props> = ({ blog }) => {
  const image = blog.coverImage?.url;

  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm h-100">

        {image && (
          <img
            src={`http://localhost:1337${image}`}
            className="card-img-top"
            alt={blog.title}
            style={{ height: "220px", objectFit: "cover" }}
          />
        )}

        <div className="card-body">
          <h5 className="card-title fw-bold">{blog.title}</h5>
          <p className="card-text text-muted">
            {blog.content?.[0]?.children?.[0]?.text?.substring(0, 120)}...
          </p>
            <Link to={`/blog/${blog.slug}`} className="btn btn-primary mt-auto">
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
