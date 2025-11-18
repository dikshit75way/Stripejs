import { useState, type FormEvent } from "react";
import { createBlog } from "../service/api";
import { Navigate, redirect, useNavigate } from "react-router-dom";

const AddBlog = () => {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState(""); // NEW
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Generate slug automatically from title
  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[\s\W-]+/g, "-"); // replace spaces & non-word chars with "-"
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createBlog({
        data: {
          title,
          slug: slug || generateSlug(title), // use provided slug or generate
          content,
        },
      });

      alert("Blog added successfully!");
      setTitle("");
      setSlug("");
      setContent("");
      navigate("/");
    } catch (error: any) {
      console.error(
        "Error adding blog:",
        error.response?.data || error.message
      );
      alert(
        "Error adding blog: " +
          error.response?.data?.error?.message ||
          error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "700px" }}>
      <h2 className="mb-4 fw-bold">Add New Blog</h2>

      <form onSubmit={handleSubmit}>
        {/* Title */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Title</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Slug */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Slug (optional)</label>
          <input
            type="text"
            className="form-control"
            value={slug}
            placeholder="Leave empty to auto-generate"
            onChange={(e) => setSlug(e.target.value)}
          />
        </div>

        {/* Content */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Content</label>
          <textarea
            rows={5}
            className="form-control"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading ? "Saving..." : "Add Blog"}
        </button>
      </form>
    </div>
  );
};

export default AddBlog;
