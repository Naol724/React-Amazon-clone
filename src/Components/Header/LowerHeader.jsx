import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import Classes from "./Header.module.css";

const categories = [
  { name: "Smartphones", path: "/category/smartphones" },
  { name: "Laptops", path: "/category/laptops" },
  { name: "Men's Shirts", path: "/category/mens-shirts" },
  { name: "Women's Dresses", path: "/category/womens-dresses" },
  { name: "Furniture", path: "/category/furniture" },
];

const menuItems = [
  { name: "Today's Deals", path: "/category/deals" },
  { name: "Customer Service", path: "/customer-service" },
  { name: "Registry", path: "/registry" },
  { name: "Gift Cards", path: "/gift-cards" },
  { name: "Sell", path: "/sell" },
];

const LowerHeader = () => {
  const [allOpen, setAllOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setAllOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") setAllOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className={Classes.lower_container}>
      <ul>
        <li className={Classes.all_menu_wrap} ref={menuRef}>
          <button
            type="button"
            className={Classes.all_menu}
            onClick={() => setAllOpen((open) => !open)}
            aria-expanded={allOpen}
            aria-haspopup="true"
          >
            <MenuIcon fontSize="small" />
            <span>Shop</span>
          </button>
          {allOpen && (
            <div className={Classes.all_dropdown} role="menu">
              <p className={Classes.dropdown_title}>Categories</p>
              {categories.map((cat) => (
                <Link
                  key={cat.path}
                  to={cat.path}
                  className={Classes.dropdown_link}
                  role="menuitem"
                  onClick={() => setAllOpen(false)}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </li>
        {menuItems.map((item) => (
          <li key={item.path} className={Classes.nav_item}>
            <Link to={item.path} className={Classes.nav_link}>
              <span className={Classes.nav_text}>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LowerHeader;
