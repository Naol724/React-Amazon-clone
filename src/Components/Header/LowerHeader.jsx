import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiChevronDown, FiGrid } from "react-icons/fi";
import Classes from "./Header.module.css";
import { categoryLinks, utilityLinks } from "./navData";

const LowerHeader = () => {
  const [allOpen, setAllOpen] = useState(false);
  const menuRef = useRef(null);
  const { hash } = useLocation();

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
    <nav className={Classes.lower_container} aria-label="Primary">
      <ul>
        <li className={Classes.all_menu_wrap} ref={menuRef}>
          <button
            type="button"
            className={Classes.all_menu}
            onClick={() => setAllOpen((open) => !open)}
            aria-expanded={allOpen}
            aria-haspopup="true"
            aria-controls="category-menu"
          >
            <FiGrid size={16} aria-hidden="true" />
            <span>Shop</span>
            <FiChevronDown
              size={15}
              className={`${Classes.chevron} ${allOpen ? Classes.chevron_open : ""}`}
              aria-hidden="true"
            />
          </button>
          {allOpen && (
            <div className={Classes.all_dropdown} id="category-menu" role="menu">
              <p className={Classes.dropdown_title}>Categories</p>
              {categoryLinks.map((category) => (
                <Link
                  key={category.path}
                  to={category.path}
                  className={Classes.dropdown_link}
                  role="menuitem"
                  onClick={() => setAllOpen(false)}
                >
                  <span>{category.name}</span>
                  {category.description && (
                    <small className={Classes.dropdown_desc}>
                      {category.description}
                    </small>
                  )}
                </Link>
              ))}
            </div>
          )}
        </li>
        {utilityLinks.map((item) => (
          <li key={item.path} className={Classes.nav_item}>
            <NavLink
              to={item.path}
              className={({ isActive }) => {
                const anchorHash = item.path.includes("#")
                  ? item.path.slice(item.path.indexOf("#"))
                  : null;
                const active = item.anchor ? hash === anchorHash : isActive;
                return `${Classes.nav_link} ${
                  item.highlight ? Classes.nav_link_highlight : ""
                } ${active ? Classes.active : ""}`;
              }}
            >
              <span className={Classes.nav_text}>{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default LowerHeader;
