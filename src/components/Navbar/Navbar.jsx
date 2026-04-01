import { siteData } from "../../data/siteData";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <div className="logo-wrap">
          <span className="logo-dot"></span>
          <h2 className="logo">{siteData.brand}</h2>
        </div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>

        {/* NOTE: anchor styled like button */}
        <a href="#pricing" className="nav-btn-link">
          Get Started
        </a>
      </div>
    </nav>
  );
}