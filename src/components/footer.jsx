import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/footer.css";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

function Footer() {
  return (
    <footer className="tailverse-footer mt-5">
      <div className="container">
        <motion.div
          className="row gy-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {/* Brand */}
          <motion.div className="col-lg-4" variants={fadeUp}>
            <h3 className="tailverse-footer-logo">🐾 TailVerse</h3>
            <p className="tailverse-footer-text">
              Your trusted companion for pet adoption, healthcare,
              shopping, and AI-powered pet assistance.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div className="col-lg-2 col-md-6" variants={fadeUp}>
            <h5>Quick Links</h5>

            <ul className="tailverse-footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/adoption">Adoption</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/store">Store</Link></li>
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div className="col-lg-3 col-md-6" variants={fadeUp}>
            <h5>Support</h5>

            <ul className="tailverse-footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div className="col-lg-3" variants={fadeUp}>
            <h5>Contact</h5>

            <p className="tailverse-footer-contact">📧 support@tailverse.com</p>

            <p className="tailverse-footer-contact">📞 +91 98765 43210</p>

            <div className="tailverse-social-icons">
              {["🌐", "📷", "💼", "🐦"].map((icon, i) => (
                <motion.a
                  href="#"
                  key={i}
                  whileHover={{ y: -4, scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 16 }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <hr />

        <div className="tailverse-footer-copyright text-center">
          © {new Date().getFullYear()} TailVerse. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;