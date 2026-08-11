import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaPaw,
  FaUserMd,
  FaStore,
  FaHeart,
  FaRobot,
  FaDog,
  FaShieldAlt,
  FaCalendarCheck,
  FaStar,
  FaArrowRight,
  FaUserPlus,
  FaClipboardList,
  FaSmile,
} from "react-icons/fa";
import "../styles/services.css";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const features = [
  {
    icon: <FaPaw />,
    title: "Pet Grooming",
    desc: "Professional grooming services to keep your furry friends clean, healthy, and happy.",
  },
  {
    icon: <FaUserMd />,
    title: "Vet Consultation",
    desc: "Book appointments with trusted veterinarians and get expert medical advice.",
  },
  {
    icon: <FaStore />,
    title: "Pet Store",
    desc: "Purchase quality food, toys, medicines, and accessories for every pet.",
  },
  {
    icon: <FaHeart />,
    title: "Pet Adoption",
    desc: "Find loving companions and give rescued pets a forever home.",
  },
  {
    icon: <FaRobot />,
    title: "AI Pet Assistant",
    desc: "Receive instant AI-powered pet care guidance and personalized recommendations.",
  },
  {
    icon: <FaDog />,
    title: "Pet Health",
    desc: "Store vaccination records, medical history, and health reminders securely.",
  },
];

const cardTints = ["#E8F9FF", "#C4D9FF", "#FFFFFF"];

const whyFeatures = [
  {
    icon: <FaUserMd />,
    title: "Trusted Experts",
    desc: "A vetted network of groomers and veterinarians who treat every pet like family.",
  },
  {
    icon: <FaRobot />,
    title: "AI Powered Assistance",
    desc: "Get instant answers on nutrition, behavior, and care whenever you need them.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Health Records",
    desc: "Vaccination history and medical notes, encrypted and always within reach.",
  },
  {
    icon: <FaCalendarCheck />,
    title: "Easy Appointment Booking",
    desc: "Reserve grooming slots or vet visits in a couple of taps, no phone calls needed.",
  },
];

const steps = [
  { icon: <FaUserPlus />, title: "Create Account", desc: "Sign up in seconds and set up your pet's profile." },
  { icon: <FaClipboardList />, title: "Choose Service", desc: "Pick grooming, vet care, adoption, or the store." },
  { icon: <FaCalendarCheck />, title: "Book Appointment", desc: "Select a time that works and confirm instantly." },
  { icon: <FaSmile />, title: "Enjoy Happy Pet Care", desc: "Relax while your pet gets the care they deserve." },
];

const stats = [
  { end: 10000, suffix: "+", label: "Happy Pets" },
  { end: 250, suffix: "+", label: "Veterinarians" },
  { end: 150, suffix: "+", label: "Grooming Centers" },
  { end: 98, suffix: "%", label: "Customer Satisfaction" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    pet: "Golden Retriever",
    rating: 5,
    review:
      "TailVerse made booking a groomer effortless. My dog Buddy comes home looking and smelling amazing every time.",
    initials: "PS",
  },
  {
    name: "Arjun Mehta",
    pet: "Persian Cat",
    rating: 5,
    review:
      "The AI assistant helped me figure out a diet change for my cat overnight. Having vaccination records in one place is a huge relief too.",
    initials: "AM",
  },
  {
    name: "Sara Khan",
    pet: "Rescued Beagle",
    rating: 5,
    review:
      "We adopted Cooper through TailVerse and the whole process felt genuinely caring, not transactional. Couldn't be happier.",
    initials: "SK",
  },
];

/* -------------------------------------------------------------------------- */
/*  Small reusable pieces                                                     */
/* -------------------------------------------------------------------------- */

function Counter({ end, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, end]);

  return (
    <span ref={ref} className="stat-number">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 520 480"
      className="hero-illustration"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of a dog and cat"
    >
      <defs>
        <linearGradient id="blob1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C5BAFF" />
          <stop offset="100%" stopColor="#C4D9FF" />
        </linearGradient>
      </defs>
      <ellipse cx="260" cy="410" rx="190" ry="30" fill="#C4D9FF" opacity="0.5" />
      <circle cx="380" cy="90" r="90" fill="url(#blob1)" opacity="0.35" />
      <circle cx="90" cy="360" r="70" fill="#E8F9FF" opacity="0.7" />

      {/* Dog */}
      <g>
        <ellipse cx="200" cy="330" rx="95" ry="70" fill="#5B7CFA" opacity="0.15" />
        <path
          d="M150 250c-10-30 5-55 30-60 5-20 30-25 45-10 20-5 40 10 38 32 22 8 28 35 12 52-4 28-30 46-62 46-40 0-70-25-63-60z"
          fill="#FFD9A0"
        />
        <ellipse cx="135" cy="225" rx="18" ry="28" fill="#F6B96B" transform="rotate(-20 135 225)" />
        <ellipse cx="235" cy="220" rx="18" ry="28" fill="#F6B96B" transform="rotate(20 235 220)" />
        <circle cx="175" cy="255" r="6" fill="#2F2F2F" />
        <circle cx="215" cy="252" r="6" fill="#2F2F2F" />
        <ellipse cx="195" cy="275" rx="10" ry="7" fill="#2F2F2F" />
        <path d="M185 285q10 8 20 0" stroke="#2F2F2F" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* Cat */}
      <g transform="translate(280,170)">
        <path d="M30 40l10-35 20 30z" fill="#C5BAFF" />
        <path d="M110 40l-10-35-20 30z" fill="#C5BAFF" />
        <ellipse cx="70" cy="90" rx="60" ry="55" fill="#C5BAFF" />
        <circle cx="52" cy="85" r="5" fill="#2F2F2F" />
        <circle cx="90" cy="85" r="5" fill="#2F2F2F" />
        <path d="M60 105q10 8 20 0" stroke="#2F2F2F" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M25 100h-20M25 108h-22M115 100h20M115 108h22" stroke="#2F2F2F" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Paw accents */}
      <g fill="#5B7CFA" opacity="0.5">
        <circle cx="420" cy="340" r="6" />
        <circle cx="440" cy="330" r="5" />
        <circle cx="410" cy="320" r="4" />
      </g>
    </svg>
  );
}

function PetsIllustration() {
  return (
    <svg
      viewBox="0 0 420 360"
      className="pets-illustration"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of happy pets together"
    >
      <ellipse cx="210" cy="320" rx="170" ry="24" fill="#C4D9FF" opacity="0.6" />
      <circle cx="90" cy="80" r="70" fill="#E8F9FF" />
      <circle cx="330" cy="110" r="55" fill="#C5BAFF" opacity="0.35" />

      {/* Dog body */}
      <g>
        <ellipse cx="150" cy="230" rx="80" ry="65" fill="#FFD9A0" />
        <ellipse cx="100" cy="185" rx="16" ry="24" fill="#F6B96B" transform="rotate(-15 100 185)" />
        <ellipse cx="200" cy="185" rx="16" ry="24" fill="#F6B96B" transform="rotate(15 200 185)" />
        <circle cx="130" cy="220" r="6" fill="#2F2F2F" />
        <circle cx="170" cy="220" r="6" fill="#2F2F2F" />
        <ellipse cx="150" cy="240" rx="9" ry="6" fill="#2F2F2F" />
        <path d="M140 250q10 7 20 0" stroke="#2F2F2F" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* Cat body */}
      <g transform="translate(210,140)">
        <path d="M20 30l8-28 16 24z" fill="#C5BAFF" />
        <path d="M90 30l-8-28-16 24z" fill="#C5BAFF" />
        <ellipse cx="55" cy="80" rx="55" ry="50" fill="#C5BAFF" />
        <circle cx="38" cy="75" r="5" fill="#2F2F2F" />
        <circle cx="72" cy="75" r="5" fill="#2F2F2F" />
        <path d="M47 95q8 6 16 0" stroke="#2F2F2F" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      <g fill="#5B7CFA" opacity="0.4">
        <circle cx="60" cy="300" r="6" />
        <circle cx="80" cy="290" r="5" />
      </g>
    </svg>
  );
}

function CtaIllustration() {
  return (
    <svg
      viewBox="0 0 300 260"
      className="cta-illustration"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of a happy dog with a heart"
    >
      <circle cx="150" cy="130" r="120" fill="#FFFFFF" opacity="0.08" />
      <ellipse cx="150" cy="230" rx="110" ry="18" fill="#000000" opacity="0.08" />
      <ellipse cx="150" cy="150" rx="80" ry="65" fill="#FFD9A0" />
      <ellipse cx="100" cy="105" rx="16" ry="24" fill="#F6B96B" transform="rotate(-15 100 105)" />
      <ellipse cx="200" cy="105" rx="16" ry="24" fill="#F6B96B" transform="rotate(15 200 105)" />
      <circle cx="130" cy="140" r="6" fill="#2F2F2F" />
      <circle cx="170" cy="140" r="6" fill="#2F2F2F" />
      <ellipse cx="150" cy="160" rx="9" ry="6" fill="#2F2F2F" />
      <path d="M140 170q10 7 20 0" stroke="#2F2F2F" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path
        d="M150 60c-8-14-30-14-32 4-2 16 20 28 32 36 12-8 34-20 32-36-2-18-24-18-32-4z"
        fill="#FF9BB3"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Animation variants                                                        */
/* -------------------------------------------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

/* -------------------------------------------------------------------------- */
/*  Main component                                                            */
/* -------------------------------------------------------------------------- */

export default function Services() {
  return (
      
    <div className="tv-page">
      {/* ---------------- Hero ---------------- */}
      <section className="hero">
        <div className="hero-blob hero-blob--one" />
        <div className="hero-blob hero-blob--two" />
        <div className="container hero-inner">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="show"
            variants={staggerContainer}
          >
            <motion.span className="badge" variants={fadeUp}>
              🐾 Premium Pet Services
            </motion.span>
            <motion.h1 variants={fadeUp}>
              Everything Your Pet Needs, <span className="accent-text">All in One Place</span>
            </motion.h1>
            <motion.p className="hero-sub" variants={fadeUp}>
              TailVerse brings grooming, vet care, adoption, and an AI pet assistant
              together in one calm, well-designed home for you and your companion.
            </motion.p>
            <motion.div className="hero-actions" variants={fadeUp}>
              <a href="#services-grid" className="btn btn-primary">
                Explore Services
              </a>
              <a href="#book" className="btn btn-outline">
                Book Appointment
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              className="hero-illustration-wrap"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <HeroIllustration />
            </motion.div>

            <motion.div
              className="floating-card fc-1"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <FaRobot /> AI Assistant
            </motion.div>
            <motion.div
              className="floating-card fc-2"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <FaPaw /> Grooming
            </motion.div>
            <motion.div
              className="floating-card fc-3"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <FaHeart /> Adoption
            </motion.div>
            <motion.div
              className="floating-card fc-4"
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <FaDog /> Health
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- Services Grid ---------------- */}
      <section className="services-grid-section" id="services-grid">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <span className="eyebrow">What We Offer</span>
            <h2>Services built around your pet's whole life</h2>
            <p>From the first grooming session to lifelong health records, TailVerse covers it all.</p>
          </motion.div>

          <motion.div
            className="services-grid"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
          >
            {features.map((f, i) => (
              <motion.article
                className="service-card"
                key={f.title}
                style={{ backgroundColor: cardTints[i % cardTints.length] }}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <motion.div
                  className="service-icon"
                  whileHover={{ rotate: [0, -10, 10, -6, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {f.icon}
                </motion.div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <a href={`#${f.title.toLowerCase().replace(/\s+/g, "-")}`} className="learn-more">
                  Learn More <FaArrowRight />
                </a>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- Why Choose TailVerse ---------------- */}
      <section className="why-section">
        <div className="container why-inner">
          <motion.div
            className="why-visual"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <PetsIllustration />
          </motion.div>

          <motion.div
            className="why-content"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.span className="eyebrow" variants={fadeUp}>
              Why TailVerse
            </motion.span>
            <motion.h2 variants={fadeUp}>A platform pet parents actually trust</motion.h2>

            <div className="why-grid">
              {whyFeatures.map((w) => (
                <motion.div className="why-card" key={w.title} variants={fadeUp}>
                  <div className="why-icon">{w.icon}</div>
                  <div>
                    <h4>{w.title}</h4>
                    <p>{w.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- How It Works ---------------- */}
      <section className="how-section">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <span className="eyebrow">Getting Started</span>
            <h2>How It Works</h2>
            <p>Four simple steps between you and stress-free pet care.</p>
          </motion.div>

          <motion.div
            className="timeline"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <div className="timeline-line" />
            {steps.map((s, i) => (
              <motion.div className="timeline-step" key={s.title} variants={fadeUp}>
                <div className="timeline-circle">{s.icon}</div>
                <span className="timeline-index">Step {i + 1}</span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- Statistics ---------------- */}
      <section className="stats-section">
        <div className="container">
          <motion.div
            className="stats-grid"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            {stats.map((s) => (
              <motion.div className="stat-card" key={s.label} variants={fadeUp}>
                <Counter end={s.end} suffix={s.suffix} />
                <span className="stat-label">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- Testimonials ---------------- */}
      <section className="testimonials-section">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <span className="eyebrow">Loved by Pet Parents</span>
            <h2>What our community says</h2>
          </motion.div>

          <motion.div
            className="testimonials-grid"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {testimonials.map((t) => (
              <motion.div className="testimonial-card" key={t.name} variants={fadeUp}>
                <div className="testimonial-stars">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <p className="testimonial-review">&ldquo;{t.review}&rdquo;</p>
                <div className="testimonial-person">
                  <div className="avatar">{t.initials}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.pet}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="cta-section" id="book">
        <div className="container cta-inner">
          <div className="cta-text">
            <h2>Ready to Give Your Pet the Best Care?</h2>
            <p>
              Join thousands of pet parents who trust TailVerse for grooming, health
              records, adoption, and expert advice, all in one place.
            </p>
            <div className="cta-actions">
              <a href="#get-started" className="btn btn-primary">
                Get Started
              </a>
              <a href="#contact" className="btn btn-ghost">
                Contact Us
              </a>
            </div>
          </div>
          <motion.div
            className="cta-visual"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <CtaIllustration />
          </motion.div>
        </div>
      </section>

      {/* ---------------- Footer CTA Strip ---------------- */}
      <section className="footer-strip">
        <div className="container footer-strip-inner">
          <p>Your pet deserves love, care, and the best services every day.</p>
          <a href="#services-grid" className="btn btn-primary">
            Explore TailVerse
          </a>
        </div>
      </section>
    </div>
  );
}