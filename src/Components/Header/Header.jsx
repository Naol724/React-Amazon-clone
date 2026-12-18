import React, { useContext, useEffect, useState } from "react";
import Classes from "./Header.module.css";
import { Link, useNavigate } from "react-router-dom";
import {
  FiChevronRight,
  FiMapPin,
  FiMenu,
  FiPackage,
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiX,
} from "react-icons/fi";
import LowerHeader from "./LowerHeader";
import { DataContext } from "../DataProvider/DataContext";
import { auth } from "../../Utility/firebase";
import { categoryLinks, searchCategories, utilityLinks } from "./navData";

const Header = () => {
  const [{ user, basket }] = useContext(DataContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [isScrolled, setIsScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 10
  );
  const navigate = useNavigate();

  const totalItem = (basket ?? []).reduce((amount, item) => {
    return amount + (item.amount ?? 0);
  }, 0);

  const cartCountLabel = totalItem > 99 ? "99+" : totalItem;
  const userName = user?.email?.split("@")[0] || "there";

  useEffect(() => {
    const updateScrolled = () => setIsScrolled(window.scrollY > 10);

    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    if (!mobileMenuOpen) setSearchOpen(false);
  };

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
    if (!searchOpen) setMobileMenuOpen(false);
  };

  const handleSignOut = () => {
    auth.signOut();
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.trim();
    if (!term && !searchCategory) return;

    if (searchCategory && !term) {
      navigate(`/category/${encodeURIComponent(searchCategory)}`);
    } else if (searchCategory && term) {
      navigate(
        `/category/search?q=${encodeURIComponent(term)}&cat=${encodeURIComponent(searchCategory)}`
      );
    } else {
      navigate(`/category/search?q=${encodeURIComponent(term)}`);
    }

    setSearchTerm("");
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <section
      className={`${Classes.fixed} ${isScrolled ? Classes.is_scrolled : ""}`}
    >
      <a href="#main-content" className={Classes.skip_link}>
        Skip to main content
      </a>
      <section>
        <div className={Classes.header_container}>
          <button
            className={Classes.mobile_menu_btn}
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
            <span className={Classes.menu_label}>Menu</span>
          </button>

          <div className={Classes.logo_container}>
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="NEXORA home"
              className={Classes.brand}
            >
              <span className={Classes.brand_mark} aria-hidden="true">
                N
              </span>
              <span className={Classes.brand_text}>
                <span className={Classes.brand_name}>NEXORA</span>
                <span className={Classes.brand_tagline}>Modern commerce</span>
              </span>
            </Link>

            <div className={Classes.delivery} title="Delivery location">
              <FiMapPin size={17} aria-hidden="true" />
              <div>
                <p>Deliver to</p>
                <span>Ethiopia</span>
              </div>
            </div>
          </div>

          <form
            className={`${Classes.search} ${Classes.desktop_search}`}
            onSubmit={handleSearch}
            role="search"
          >
            <label htmlFor="search-category" className="sr-only">
              Search category
            </label>
            <select
              id="search-category"
              className={Classes.search_category}
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
            >
              {searchCategories.map((category) => (
                <option key={category.value || "all"} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
            <label htmlFor="desktop-search" className="sr-only">
              Search products
            </label>
            <input
              id="desktop-search"
              type="search"
              placeholder="Search phones, laptops, fashion and more"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={Classes.search_input}
              autoComplete="off"
            />
            <button type="submit" className={Classes.search_btn} aria-label="Search">
              <FiSearch size={19} />
            </button>
          </form>

          <button
            className={Classes.mobile_search_btn}
            onClick={toggleSearch}
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            aria-controls="mobile-search"
          >
            <FiSearch size={21} />
          </button>

          <div className={Classes.order_container}>
            {user ? (
              <div className={Classes.account_link}>
                <span className={Classes.action_icon} aria-hidden="true">
                  <FiUser size={19} />
                </span>
                <div className={Classes.action_copy}>
                  <p>Hello, {userName}</p>
                  <button
                    type="button"
                    className={Classes.sign_out_text}
                    onClick={handleSignOut}
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/auth" className={Classes.account_link}>
                <span className={Classes.action_icon} aria-hidden="true">
                  <FiUser size={19} />
                </span>
                <div className={Classes.action_copy}>
                  <p>Hello, sign in</p>
                  <span>Account</span>
                </div>
              </Link>
            )}

            <Link to="/orders" className={Classes.orders_link}>
              <span className={Classes.action_icon} aria-hidden="true">
                <FiPackage size={19} />
              </span>
              <div className={Classes.action_copy}>
                <p>Returns</p>
                <span>& Orders</span>
              </div>
            </Link>

            <Link
              to="/cart"
              className={Classes.cart}
              aria-label={`Cart, ${totalItem} items`}
            >
              <span className={Classes.cart_icon_wrap} aria-hidden="true">
                <FiShoppingBag size={23} />
                <span className={Classes.cart_count}>{cartCountLabel}</span>
              </span>
              <span className={Classes.cart_text}>Cart</span>
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className={Classes.mobile_search} id="mobile-search">
            <form className={Classes.search} onSubmit={handleSearch} role="search">
              <select
                className={Classes.search_category}
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                aria-label="Search category"
              >
                {searchCategories.map((category) => (
                  <option key={category.value || "all"} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              <input
                type="search"
                placeholder="Search NEXORA"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={Classes.search_input}
                autoFocus
                aria-label="Search products"
              />
              <button type="submit" className={Classes.search_btn} aria-label="Search">
                <FiSearch size={18} />
              </button>
            </form>
          </div>
        )}

        {mobileMenuOpen && (
          <div
            className={Classes.mobile_menu}
            id="mobile-navigation"
            role="dialog"
            aria-label="Navigation menu"
          >
            <div className={Classes.mobile_menu_content}>
              <div className={Classes.mobile_user_info}>
                {user ? (
                  <div>
                    <p className={Classes.user_greeting}>Hello, {userName}</p>
                    <button onClick={handleSignOut} className={Classes.sign_out_btn}>
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/auth"
                    onClick={handleMobileLinkClick}
                    className={Classes.sign_in_link}
                  >
                    <p>Hello, sign in</p>
                    <span>Account & Lists</span>
                  </Link>
                )}
              </div>

              <nav className={Classes.mobile_menu_links} aria-label="Mobile">
                <p className={Classes.mobile_section_label}>Shop</p>
                {categoryLinks.map((category) => (
                  <Link
                    key={category.path}
                    to={category.path}
                    onClick={handleMobileLinkClick}
                    className={Classes.mobile_link}
                  >
                    <span>{category.name}</span>
                    <FiChevronRight className={Classes.mobile_link_icon} aria-hidden="true" />
                  </Link>
                ))}

                <p className={Classes.mobile_section_label}>Explore</p>
                {utilityLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={handleMobileLinkClick}
                    className={`${Classes.mobile_link} ${
                      item.highlight ? Classes.mobile_link_highlight : ""
                    }`}
                  >
                    <span>{item.name}</span>
                    <FiChevronRight className={Classes.mobile_link_icon} aria-hidden="true" />
                  </Link>
                ))}

                <p className={Classes.mobile_section_label}>Account</p>
                <Link to="/orders" onClick={handleMobileLinkClick} className={Classes.mobile_link}>
                  <span>Your Orders</span>
                  <FiChevronRight className={Classes.mobile_link_icon} aria-hidden="true" />
                </Link>
                <Link to="/cart" onClick={handleMobileLinkClick} className={Classes.mobile_link}>
                  <span>Your Cart ({totalItem})</span>
                  <FiChevronRight className={Classes.mobile_link_icon} aria-hidden="true" />
                </Link>
                <Link
                  to="/customer-service"
                  onClick={handleMobileLinkClick}
                  className={Classes.mobile_link}
                >
                  <span>Customer Service</span>
                  <FiChevronRight className={Classes.mobile_link_icon} aria-hidden="true" />
                </Link>
              </nav>
            </div>
          </div>
        )}
      </section>

      <LowerHeader />
    </section>
  );
};

export default Header;
