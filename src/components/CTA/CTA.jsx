import { motion } from "framer-motion";
import "./CTA.css";

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="container">
        <motion.div
          className="cta-box"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <h2>Build your launch page faster</h2>
          <p>
            Give your product a clean, modern front door without starting from
            zero.
          </p>

          <div className="cta-actions">
            <motion.a
              href="#pricing"
              className="button-link"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Started
            </motion.a>

            <motion.a
              href="#features"
              className="button-link secondary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              See Demo
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}