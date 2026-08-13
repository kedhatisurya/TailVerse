import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { AuthContext } from "../context/AuthContext";
import {
  FaPaw,
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaUser,
  FaPhone,
  FaRobot,
} from "react-icons/fa";

import "../styles/login.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  useEffect(() => {
    const navbars = document.querySelectorAll("nav.navbar");
    navbars.forEach((navbar) => {
      navbar.style.display = "none";
    });

    return () => {
      navbars.forEach((navbar) => {
        navbar.style.display = "";
      });
    };
  }, []);

  // -----------------------------
  // UI States
  // -----------------------------

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // -----------------------------
  // Form Data
  // -----------------------------

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // -----------------------------
  // Handle Input Change
  // -----------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -----------------------------
  // Toggle Login / Signup
  // -----------------------------

  const toggleForm = () => {
    setIsLogin((prev) => !prev);

    setError("");

    setFormData({
      name: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  // -----------------------------
  // Submit Form
  // -----------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        const response = await axios.post(
          "http://localhost:5172/api/users/login",
          {
            email: formData.email,
            password: formData.password,
          },
          {
            withCredentials: true,
          }
        );

        alert(response.data.message);

        login();
        navigate("/");
      } else {
        if (formData.password !== formData.confirmPassword) {
          setError("Passwords do not match");
          setLoading(false);
          return;
        }

        const response = await axios.post(
          "http://localhost:5172/api/users/signup",
          {
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            password: formData.password,
          },
          {
            withCredentials: true,
          }
        );

        alert(response.data.message);

        setFormData({
          name: "",
          phone: "",
          email: "",
          password: "",
          confirmPassword: "",
        });

        setIsLogin(true);
      }
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message || "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">

      {/* ================= LEFT PANEL ================= */}

      <div className="left-panel">

        <div className="bg-circle circle1"></div>
        <div className="bg-circle circle2"></div>
        <div className="bg-circle circle3"></div>

        <div className="animation-wrapper">

          <DotLottieReact
            src="https://lottie.host/b6a24ff2-1f63-4550-adf4-1757919529db/X8tgNXEEn1.lottie"
            loop
            autoplay
          />

          <h1>
            Your Pets Deserve
            <br />
            The Best Care
          </h1>

          <p>
            Connect with certified vets, track your pet's health,
            and receive AI-powered guidance anytime, anywhere.
          </p>

          <div className="stats">

            <div className="stat-card card1">
              <FaPaw />

              <div>
                <h4>5,000+</h4>
                <span>Happy Pets</span>
              </div>

            </div>

            <div className="stat-card card2">

              <FaUser />

              <div>
                <h4>200+</h4>
                <span>Verified Vets</span>
              </div>

            </div>

            <div className="stat-card card3">

              <FaRobot />

              <div>
                <h4>24/7</h4>
                <span>AI Assistant</span>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= RIGHT PANEL ================= */}

      <div className="right-panel">

        <div className="login-card">

          {/* Logo */}

          <div className="logo">

            <div className="logo-icon">
              <FaPaw />
            </div>

            <div>

              <h2>
                Tail<span>Verse</span>
              </h2>

              <p>Pet Care Platform</p>

            </div>

          </div>

          {/* Toggle */}

          <div className="toggle-container">

            <button
              className={isLogin ? "active" : ""}
              onClick={() => setIsLogin(true)}
              type="button"
            >
              Sign In
            </button>

            <button
              className={!isLogin ? "active" : ""}
              onClick={() => setIsLogin(false)}
              type="button"
            >
              Sign Up
            </button>

          </div>

          {/* Heading */}

          <div className="heading">

            <h1>
              {isLogin
                ? "Welcome Back 👋"
                : "Create Account 🐾"}
            </h1>

            <p>
              {isLogin
                ? "Sign in to continue caring for your pets."
                : "Create your TailVerse account in just a minute."}
            </p>

          </div>

          <form onSubmit={handleSubmit}>
                        {!isLogin && (
              <>
                <div className="input-group">
                  <FaUser className="input-icon" />

                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <FaPhone className="input-icon" />

                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}

            <div className="input-group">
              <FaEnvelope className="input-icon" />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <FaLock className="input-icon" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {!isLogin && (
              <div className="input-group">
                <FaLock className="input-icon" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            {isLogin ? (
              <div className="options">
                <label>
                  <input type="checkbox" />
                  Remember Me
                </label>

                <a href="#">Forgot Password?</a>
              </div>
            ) : (
              <div className="options">
                <label>
                  <input type="checkbox" required />
                  I agree to the Terms & Conditions
                </label>
              </div>
            )}

            {error && (
              <div
                style={{
                  color: "#e63946",
                  marginBottom: "15px",
                  textAlign: "center",
                  fontWeight: "500",
                }}
              >
                {error}
              </div>
            )}

            <button
              className="login-btn"
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Please Wait..."
                : isLogin
                ? "Sign In To TailVerse →"
                : "Create Account →"}
            </button>

            <div className="divider">
              <span>OR</span>
            </div>

            <button
              type="button"
              className="google-btn"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
                alt="Google"
              />

              Continue with Google
            </button>
                        <div className="bottom-text">
              {isLogin ? (
                <>
                  Don't have an account?{" "}
                  <span onClick={toggleForm}>
                    Sign Up
                  </span>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <span onClick={toggleForm}>
                    Sign In
                  </span>
                </>
              )}
            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;
