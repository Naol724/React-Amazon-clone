import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import classes from "./Footer.module.css";

const Footer = () => {
  const footerSections = [
    {
      title: "Get to Know Us",
      links: [
        { name: "About Amazon", path: "/customer-service" },
        { name: "Careers", path: "/customer-service" },
        { name: "Press Releases", path: "/customer-service" },
        { name: "Amazon Science", path: "/customer-service" },
      ],
    },
    {
      title: "Make Money with Us",
      links: [
        { name: "Sell on Amazon", path: "/sell" },
        { name: "Become an Affiliate", path: "/sell" },
        { name: "Advertise Your Products", path: "/sell" },
        { name: "Self-Publish with Us", path: "/sell" },
      ],
    },
    {
      title: "Amazon Payment Products",
      links: [
        { name: "Gift Cards", path: "/gift-cards" },
        { name: "Shop with Points", path: "/gift-cards" },
        { name: "Reload Your Balance", path: "/gift-cards" },
        { name: "Amazon Currency Converter", path: "/customer-service" },
      ],
    },
    {
      title: "Let Us Help You",
      links: [
        { name: "Your Account", path: "/auth" },
        { name: "Your Orders", path: "/orders" },
        { name: "Shipping Rates & Policies", path: "/customer-service" },
        { name: "Returns & Replacements", path: "/customer-service" },
        { name: "Help", path: "/customer-service" },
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
          {footerSections.map((section) => (
            <div key={section.title} className={classes.footer_section}>
              <h3>{section.title}</h3>
              <ul>
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path}>{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className={classes.footer_middle}>
        <div className={classes.footer_logo}>
          <Link to="/" aria-label="Amazon home">
            <img
              src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
              alt="Amazon"
            />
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
          © {new Date().getFullYear()}, Amazon Clone — Demo project
        </div>
      </div>

      <div className={classes.social_media}>
        <h4>Connect with us</h4>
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
