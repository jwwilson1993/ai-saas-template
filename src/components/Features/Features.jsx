import { motion } from "framer-motion";
import { siteData } from "../../data/siteData";
import "./Features.css";

export default function Features() {
  return (
    <section id="features" className="section features">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Capabilities</p>
          <h2 className="section-title">Built to look sharp and convert fast</h2>
          <p className="section-subtitle">
            A polished section layout with clear hierarchy, responsive behavior,
            and clean editing flow.
          </p>
        </div>

        <div className="feature-grid">
          {siteData.features.map((feature, index) => (
            <motion.div
              className="feature-card"
              key={feature.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <div className="feature-number">0{index + 1}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}