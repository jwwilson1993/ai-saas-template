import { useState } from "react";
import { siteData } from "../../data/siteData";
import "./FAQ.css";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // NOTE: first item open by default

  return (
    <section id="faq" className="section faq">
      <div className="container faq-wrap">
        <div className="faq-heading">
          <p className="section-kicker">Questions</p>
          <h2 className="section-title left">Everything you need to know</h2>
          <p className="section-copy">
            Clean answers, simple setup, and no mystery trapdoors hiding in the product.
          </p>
        </div>

        <div className="faq-list accordion">
          {siteData.faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div className={`faq-card ${isOpen ? "open" : ""}`} key={item.id}>
                <button
                  className="faq-trigger"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </button>

                {isOpen && <p className="faq-answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}