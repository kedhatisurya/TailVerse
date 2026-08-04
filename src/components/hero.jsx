import "../styles/hero.css";
import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
function Hero() {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="row align-items-center hero-row">

          {/* Left Content */}
          <div className="col-lg-6">
            <span className="hero-tag">🐾 Trusted Pet Care</span>

            <h1 className="hero-title mt-3">
              Every Tail Deserves
              <span> Love, Care & Happiness.</span>
            </h1>

            <p className="hero-text mt-4">
              From adoption and veterinary support to grooming, shopping,
              and AI-powered pet assistance—everything your furry friend
              needs is available in one place.
            </p>

            <div className="mt-4">
              <button className="btn hero-btn me-3">
                Get Started
              </button>

              <button className="btn hero-outline">
                Explore Services
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 text-center">
            <div className="hero-image-container">
              <DotLottieReact
                src="https://lottie.host/695f6a91-f9e0-4172-bcc0-c9f361a06374/2UWCwLwpPr.lottie"
                loop
                autoplay
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;