import { motion } from "framer-motion";
import { siteData } from "../../data/siteData";
import "./Pricing.css";

export default function Pricing() {
  return (
    <section id="pricing" className="section pricing">
      <div className="container">
        <div className="section-heading">
          <p className="section-kicker">Pricing</p>
          <h2 className="section-title">Simple pricing with a featured tier</h2>
          <p className="section-subtitle">
            Built for digital product previews, demos, and clean comparison layouts.
          </p>
        </div>

        <div className="pricing-grid">
          {siteData.pricing.map((plan, index) => (
            <motion.div
              className={`pricing-card ${plan.highlight ? "highlight" : ""}`}
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
            >
              {plan.highlight && <span className="pricing-badge">Most Popular</span>}

              <h3>{plan.name}</h3>
              <p className="price">{plan.price}</p>
              <p className="pricing-copy">{plan.text}</p>

              <ul className="pricing-list">
                <li>Responsive layout</li>
                <li>Easy content edits</li>
                <li>Reusable components</li>
              </ul>

              <motion.button
                className={plan.highlight ? "" : "secondary"}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                {plan.highlight ? "Choose Pro" : "Get Started"}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}