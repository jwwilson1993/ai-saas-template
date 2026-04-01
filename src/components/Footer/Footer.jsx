import { siteData } from "../../data/siteData";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        {/* NOTE: using brand from siteData keeps it editable */}
        <p>© 2026 {siteData.brand}. All rights reserved.</p>
      </div>
    </footer>
  );
}