import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import { FaFire, FaHeadset, FaGift, FaCreditCard, FaStore } from "react-icons/fa";
import Classes from "./Header.module.css";

const categories = [
  { name: "Electronics", path: "/category/electronics" },
  { name: "Men's Clothing", path: "/category/men's clothing" },
  { name: "Women's Clothing", path: "/category/women's clothing" },
  { name: "Jewelery", path: "/category/jewelery" },
];

const menuItems = [
  {
    name: "Today's Deals",
    path: "/category/deals",
    icon: <FaFire />,
    description: "Limited-time offers & flash sales",
  },
  {
    name: "Customer Service",
    path: "/customer-service",
    icon: <FaHeadset />,
    description: "24/7 support & help center",
  },
  {
    name: "Registry",
    path: "/registry",
    icon: <FaGift />,
    description: "Wedding, baby & gift registries",
  },
  {
    name: "Gift Cards",
    path: "/gift-cards",
    icon: <FaCreditCard />,
    description: "Perfect gifts for everyone",
  },
  {
    name: "Sell",
    path: "/sell",
    icon: <FaStore />,
    description: "Start your business with us",
  },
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
            <span>All</span>
          </button>
          {allOpen && (
            <div className={Classes.all_dropdown} role="menu">
              <p className={Classes.dropdown_title}>Shop by Department</p>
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
            <Link to={item.path} className={Classes.nav_link} title={item.description}>
              <span className={Classes.nav_icon} aria-hidden="true">
                {item.icon}
              </span>
              <span className={Classes.nav_text}>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LowerHeader;
