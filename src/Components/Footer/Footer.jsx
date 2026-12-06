import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import classes from "./Footer.module.css";

const Footer = () => {
  const [openSection, setOpenSection] = useState(null);
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const update = () => setIsCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const footerSections = [
    {
      title: "Get to Know Us",
      links: [
        { name: "About NEXORA", path: "/customer-service" },
        { name: "Careers", path: "/customer-service" },
        { name: "Press", path: "/customer-service" },
        { name: "Sustainability", path: "/customer-service" },
      ],
    },
    {
      title: "Make Money with Us",
      links: [
        { name: "Sell on NEXORA", path: "/sell" },
        { name: "Become an Affiliate", path: "/sell" },
        { name: "Advertise Products", path: "/sell" },
        { name: "Seller Support", path: "/sell" },
      ],
    },
    {
      title: "Payment Products",
      links: [
        { name: "Gift Cards", path: "/gift-cards" },
        { name: "Shop with Points", path: "/gift-cards" },
        { name: "Reload Balance", path: "/gift-cards" },
        { name: "Currency Help", path: "/customer-service" },
      ],
    },
    {
      title: "Let Us Help You",
      links: [
        { name: "Your Account", path: "/auth" },
        { name: "Your Orders", path: "/orders" },
        { name: "Shipping & Delivery", path: "/customer-service" },
        { name: "Returns & Replacements", path: "/customer-service" },
        { name: "Help Center", path: "/customer-service" },
      ],
    },
  ];

  return (
    <footer className={classes.footer}>
      <button
        type="button"
        className={classes.back_to_top}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Back to top
      </button>

      <div className={classes.footer_content}>
        <div className={classes.footer_sections}>
          {footerSections.map((section) => {
            const isOpen = !isCompact || openSection === section.title;
            return (
              <div key={section.title} className={classes.footer_section}>
                <button
                  type="button"
                  className={classes.section_toggle}
                  aria-expanded={isOpen}
                  onClick={() => {
                    if (!isCompact) return;
                    setOpenSection((current) =>
                      current === section.title ? null : section.title
                    );
                  }}
                >
                  <h3>{section.title}</h3>
                  <span className={classes.toggle_icon} aria-hidden="true">
                    {isCompact ? (isOpen ? "−" : "+") : ""}
                  </span>
                </button>
                {isOpen && (
                  <ul>
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <Link to={link.path}>{link.name}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className={classes.footer_middle}>
        <div className={classes.footer_logo}>
          <Link to="/" aria-label="NEXORA home" className={classes.brand}>
            <span className={classes.brand_mark} aria-hidden="true">
              N
            </span>
            <span className={classes.brand_name}>NEXORA</span>
          </Link>
        </div>

        <div className={classes.selectors}>
          <div className={classes.language_selector}>
            <select aria-label="Language">
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>

          <div className={classes.currency_selector}>
            <select aria-label="Currency">
              <option value="usd">$ USD - U.S. Dollar</option>
              <option value="eur">€ EUR - Euro</option>
              <option value="gbp">£ GBP - British Pound</option>
            </select>
          </div>

          <div className={classes.country_selector}>
            <select aria-label="Country">
              <option value="us">United States</option>
              <option value="et">Ethiopia</option>
              <option value="uk">United Kingdom</option>
              <option value="ca">Canada</option>
            </select>
          </div>
        </div>
      </div>

      <div className={classes.footer_bottom}>
        <div className={classes.footer_links}>
          <Link to="/customer-service">Conditions of Use</Link>
          <Link to="/customer-service">Privacy Notice</Link>
          <Link to="/customer-service">Interest-Based Ads</Link>
        </div>
        <div className={classes.copyright}>
          © {new Date().getFullYear()} NEXORA. All rights reserved.
        </div>
      </div>

      <div className={classes.social_media}>
        <h4>Connect with NEXORA</h4>
        <div className={classes.social_links}>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
            <FaYoutube />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
