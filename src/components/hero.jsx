import "../styles/hero.css";
import React from "react";
import { motion } from "framer-motion";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center hero-row">
          {/* Left Content */}
          <motion.div
            className="col-lg-6"
            initial="hidden"
            animate="show"
            variants={staggerContainer}
          >
            <motion.span className="hero-tag" variants={fadeUp}>
              🐾 Trusted Pet Care
            </motion.span>

            <motion.h1 className="hero-title mt-3" variants={fadeUp}>
              Every Tail Deserves
              <span> Love, Care & Happiness.</span>
            </motion.h1>

            <motion.p className="hero-text mt-4" variants={fadeUp}>
              From adoption and veterinary support to grooming, shopping,
              and AI-powered pet assistance—everything your furry friend
              needs is available in one place.
            </motion.p>

            <motion.div className="mt-4" variants={fadeUp}>
              <motion.button
                className="btn hero-btn me-3"
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                Get Started
              </motion.button>

              <motion.button
                className="btn hero-outline"
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                Explore Services
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <div className="col-lg-6 text-center">
            <motion.div
              className="hero-image-container"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            >
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <DotLottieReact
                  src="https://lottie.host/695f6a91-f9e0-4172-bcc0-c9f361a06374/2UWCwLwpPr.lottie"
                  loop
                  autoplay
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;