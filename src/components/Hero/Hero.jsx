import { motion } from "framer-motion";
import { siteData } from "../../data/siteData";
import "./Hero.css";

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-orb hero-orb-one"></div>
      <div className="hero-orb hero-orb-two"></div>

      <div className="container hero-layout">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">{siteData.heroBadge}</p>
          <h1>{siteData.tagline}</h1>
          <p className="hero-text">{siteData.subtext}</p>

          <div className="hero-buttons">
            {/* NOTE: button styles on anchors for navigation */}
            <motion.a
              href="#pricing"
              className="button-link"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {siteData.ctaPrimary}
            </motion.a>

            <motion.a
              href="#features"
              className="button-link secondary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {siteData.ctaSecondary}
            </motion.a>
          </div>

          <div className="trust-row">
            {siteData.trustItems.map((item, index) => (
              <motion.span
                className="trust-pill"
                key={item}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 30, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="dashboard-card main-card">
            <div className="mini-badge">Live Metrics</div>
            <h3>Campaign performance</h3>

            <div className="metric-row">
              <div className="metric-box">
                <span className="metric-label">Conversion</span>
                <strong>24.8%</strong>
              </div>
              <div className="metric-box">
                <span className="metric-label">Growth</span>
                <strong>+182%</strong>
              </div>
            </div>

            <div className="chart">
              <span style={{ height: "35%" }}></span>
              <span style={{ height: "55%" }}></span>
              <span style={{ height: "42%" }}></span>
              <span style={{ height: "70%" }}></span>
              <span style={{ height: "88%" }}></span>
              <span style={{ height: "64%" }}></span>
              <span style={{ height: "95%" }}></span>
            </div>
          </div>

          <motion.div
            className="dashboard-card floating-card"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="floating-label">Automation Status</p>
            <strong>12 workflows active</strong>
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
}