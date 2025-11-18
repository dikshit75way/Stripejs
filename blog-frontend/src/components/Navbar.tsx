import { type FC } from "react";
import { Link } from "react-router-dom";

const Navbar: FC = () => {
  return (
    <nav className="navbar navbar-light bg-light mb-4 shadow-sm">
      <div className="container d-flex justify-content-between">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          My Blog
        </Link>

        <Link className="btn btn-primary" to="/add-blog">
          + Add Blog
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
