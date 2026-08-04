import {
  FaPaw,
  FaStore,
  FaHeart,
  FaRobot,
  FaDog,
} from "react-icons/fa6";

import { FaUserMd } from "react-icons/fa";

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

function Features() {
  return (
    <section className="features-section">
      <div className="container">

        <div className="features-header">
          <span className="feature-tag">
            Why Choose TailVerse?
          </span>

          <h2>
            Everything Your Pet Needs
            <span> In One Platform</span>
          </h2>

          <p>
            TailVerse combines pet care, shopping, veterinary services,
            adoption, and AI assistance into one seamless platform.
          </p>
        </div>

        <div className="row g-4 mt-5">
          {features.map((feature, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className="feature-card">

                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h4>{feature.title}</h4>

                <p>{feature.desc}</p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Features;