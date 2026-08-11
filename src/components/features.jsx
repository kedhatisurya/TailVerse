import { FaPaw, FaStore, FaHeart, FaRobot, FaDog } from "react-icons/fa6";

import { FaUserMd } from "react-icons/fa";
import { motion } from "framer-motion";

import "../styles/features.css";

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

function Features() {
  return (
    <section className="features-section">
      <div className="container">
        <motion.div
          className="features-header"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <span className="feature-tag">Why Choose TailVerse?</span>

          <h2>
            Everything Your Pet Needs
            <span> In One Platform</span>
          </h2>

          <p>
            TailVerse combines pet care, shopping, veterinary services,
            adoption, and AI assistance into one seamless platform.
          </p>
        </motion.div>

        <motion.div
          className="row g-4 mt-5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          {features.map((feature, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <motion.div
                className="feature-card"
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <motion.div
                  className="feature-icon"
                  whileHover={{ rotate: [0, -10, 10, -6, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {feature.icon}
                </motion.div>

                <h4>{feature.title}</h4>

                <p>{feature.desc}</p>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Features;