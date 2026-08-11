import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import "../styles/navbar.css";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg py-3">
      <div className="container">

        <Link className="navbar-brand fw-bold fs-3" to="/">
          🐾 TailVerse
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/adoption">
                Adoption
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/services">
                Services
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/store">
                Store
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/assistant">
                AI Assistant
              </Link>
            </li>

            <li className="nav-item ms-lg-3">

              {isLoggedIn ? (
                <button
                  className="nav-login"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              ) : (
                <Link
                  className="nav-login"
                  to="/login"
                >
                  Login
                </Link>
              )}

            </li>

          </ul>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;