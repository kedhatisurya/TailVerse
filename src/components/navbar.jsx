import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { FaUserCircle, FaCog, FaSignOutAlt} from "react-icons/fa";
import { CiShoppingCart } from "react-icons/ci";
import "../styles/navbar.css";
import { AuthContext } from "../context/AuthContext";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
 import 'bootstrap/dist/css/bootstrap.min.css';
 import {useSelector} from "react-redux";
 import { GoHeartFill } from "react-icons/go";
import { useState } from "react";
function Navbar() {
  
  const counter=useSelector(state=>state.cart.cart)
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useContext(AuthContext);
  const cartCount=counter.length;
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
    }
  };
  const[present,Setpresent]=useState(false);
 useEffect(() => {
  const changeHeart = async () => {
    if (!isLoggedIn) {
      Setpresent(false);
      return;
    }

    try {
      const response = await fetch("/api/wishlist/getWishList", {
        credentials: "include"
      });

      if (!response.ok) {
        console.log("Wishlist request failed:", response.status);
        return;
      }

      const data = await response.json();

      console.log("Wishlist response:", data);

      Setpresent(data.products?.length > 0);
    } catch (err) {
      console.log(err);
    }
  };

  changeHeart();
}, [isLoggedIn]);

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
            { isLoggedIn && (
              <li className="nav-item">
                <Link className="nav-link" to="/assistant">
                  AI Assistant
                </Link>
              </li>
            )}
             { isLoggedIn && (
              <li className="nav-item">
                <Link className="nav-link cart-link" to="/cart">
                <CiShoppingCart size={26} />
                 <span className="cart-badge">
                   {cartCount}
                 </span>
                 </Link>
              </li>
            )}
            {isLoggedIn && (
                <li className="nav-item">
                  <Link className="nav-link" to="/wishlist">
                    <GoHeartFill size={32} 
                      style={{
                     color: present ? "red" : "black",
                      cursor: "auto",
                    
                    }}
                     />
                  </Link>
                </li>
              )
            }   
            
            {!isLoggedIn ? (
              <li className="nav-auth-buttons">
  <Link className="nav-auth-btn nav-login-btn" to="/login">
    Login
  </Link>

  <Link className="nav-auth-btn nav-signup-btn" to="/login?mode=signup">
    Sign Up
  </Link>
</li>
            ) : (
              

              <li className="nav-item ms-lg-3 dropdown">
                <button
                  className="profile-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <FaUserCircle className="profile-icon" />
                </button>

                <ul className="dropdown-menu dropdown-menu-end profile-dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/profile">
                      <FaUserCircle className="dropdown-icon" /> Profile
                    </Link>
                  </li>

                  <li>
                    <Link className="dropdown-item" to="/settings">
                      <FaCog className="dropdown-icon" /> Settings
                    </Link>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  <li>
                    <button
                      className="dropdown-item logout-item"
                      onClick={handleLogout}
                    >
                      <FaSignOutAlt className="dropdown-icon" /> Logout
                    </button>
                  </li>
                </ul>
              </li>
            )}

          </ul>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;