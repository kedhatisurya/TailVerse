import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer mt-5">
      <div className="container">

        <div className="row gy-4">

          {/* Brand */}
          <div className="col-lg-4">
            <h3 className="footer-logo">🐾 TailVerse</h3>
            <p className="footer-text">
              Your trusted companion for pet adoption, healthcare,
              shopping, and AI-powered pet assistance.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5>Quick Links</h5>

            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/adoption">Adoption</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/store">Store</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-lg-3 col-md-6">
            <h5>Support</h5>

            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3">
            <h5>Contact</h5>

            <p className="footer-contact">
              📧 support@tailverse.com
            </p>

            <p className="footer-contact">
              📞 +91 98765 43210
            </p>

            <div className="social-icons">
              <a href="#">🌐</a>
              <a href="#">📷</a>
              <a href="#">💼</a>
              <a href="#">🐦</a>
            </div>
          </div>

        </div>

        <hr />

        <div className="copyright text-center">
          © {new Date().getFullYear()} TailVerse. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;