import React, { useContext, useState } from "react";
import Classes from "./Header.module.css";
import { Link, useNavigate } from "react-router-dom";
import { SlLocationPin } from "react-icons/sl";
import { BsSearch } from "react-icons/bs";
import { BiCart } from "react-icons/bi";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import LowerHeader from "./LowerHeader";
import { DataContext } from "../DataProvider/DataProvider";
import { auth } from "../../Utility/firebase/";

const Header = () => {
  const [{ user, basket }] = useContext(DataContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const navigate = useNavigate();

  const totalItem = basket?.reduce((amount, item) => {
    return item.amount + amount;
  }, 0);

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
    <section className={Classes.fixed}>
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
          >
            {mobileMenuOpen ? <HiX size={24} /> : <HiOutlineMenu size={24} />}
          </button>

          <div className={Classes.logo_container}>
            <Link to="/" onClick={() => setMobileMenuOpen(false)} aria-label="Amazon home">
              <img
                src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
                alt="Amazon"
              />
            </Link>

            <div className={Classes.delivery} title="Delivery location">
              <SlLocationPin size={18} aria-hidden="true" />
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
              <option value="">All</option>
              <option value="electronics">Electronics</option>
              <option value="men's clothing">Men&apos;s Clothing</option>
              <option value="women's clothing">Women&apos;s Clothing</option>
              <option value="jewelery">Jewelery</option>
            </select>
            <label htmlFor="desktop-search" className="sr-only">
              Search products
            </label>
            <input
              id="desktop-search"
              type="search"
              placeholder="Search Amazon"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={Classes.search_input}
              autoComplete="off"
            />
            <button type="submit" className={Classes.search_btn} aria-label="Search">
              <BsSearch size={18} />
            </button>
          </form>

          <button
            className={Classes.mobile_search_btn}
            onClick={toggleSearch}
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
          >
            <BsSearch size={20} />
          </button>

          <div className={Classes.order_container}>
            <div className={Classes.language}>
              <img src="https://flagcdn.com/w20/us.png" alt="" />
              <select aria-label="Language">
                <option value="EN">EN</option>
                <option value="ES">ES</option>
                <option value="FR">FR</option>
              </select>
            </div>

            {user ? (
              <div className={Classes.account_link}>
                <div>
                  <p>Hello, {user?.email?.split("@")[0]}</p>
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
                <div>
                  <p>Hello, sign in</p>
                  <span>Account & Lists</span>
                </div>
              </Link>
            )}

            <Link to="/orders" className={Classes.orders_link}>
              <div>
                <p>Returns</p>
                <span>& Orders</span>
              </div>
            </Link>

            <Link to="/cart" className={Classes.cart} aria-label={`Cart, ${totalItem} items`}>
              <BiCart size={35} aria-hidden="true" />
              <span className={Classes.cart_count}>{totalItem}</span>
              <span className={Classes.cart_text}>Cart</span>
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className={Classes.mobile_search}>
            <form className={Classes.search} onSubmit={handleSearch} role="search">
              <select
                className={Classes.search_category}
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                aria-label="Search category"
              >
                <option value="">All</option>
                <option value="electronics">Electronics</option>
                <option value="men's clothing">Men&apos;s Clothing</option>
                <option value="women's clothing">Women&apos;s Clothing</option>
                <option value="jewelery">Jewelery</option>
              </select>
              <input
                type="search"
                placeholder="Search Amazon"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={Classes.search_input}
                autoFocus
                aria-label="Search products"
              />
              <button type="submit" className={Classes.search_btn} aria-label="Search">
                <BsSearch size={18} />
              </button>
            </form>
          </div>
        )}

        {mobileMenuOpen && (
          <div className={Classes.mobile_menu} role="dialog" aria-label="Navigation menu">
            <div className={Classes.mobile_menu_content}>
              <div className={Classes.mobile_user_info}>
                {user ? (
                  <div>
                    <p className={Classes.user_greeting}>
                      Hello, {user?.email?.split("@")[0]}
                    </p>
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
                <Link to="/orders" onClick={handleMobileLinkClick} className={Classes.mobile_link}>
                  <span>Your Orders</span>
                </Link>
                <Link to="/cart" onClick={handleMobileLinkClick} className={Classes.mobile_link}>
                  <span>Your Cart ({totalItem})</span>
                </Link>
                <Link
                  to="/category/electronics"
                  onClick={handleMobileLinkClick}
                  className={Classes.mobile_link}
                >
                  <span>Electronics</span>
                </Link>
                <Link
                  to="/category/men's clothing"
                  onClick={handleMobileLinkClick}
                  className={Classes.mobile_link}
                >
                  <span>Men&apos;s Clothing</span>
                </Link>
                <Link
                  to="/category/women's clothing"
                  onClick={handleMobileLinkClick}
                  className={Classes.mobile_link}
                >
                  <span>Women&apos;s Clothing</span>
                </Link>
                <Link
                  to="/category/jewelery"
                  onClick={handleMobileLinkClick}
                  className={Classes.mobile_link}
                >
                  <span>Jewelery</span>
                </Link>
                <Link
                  to="/category/deals"
                  onClick={handleMobileLinkClick}
                  className={Classes.mobile_link}
                >
                  <span>Today&apos;s Deals</span>
                </Link>
                <Link
                  to="/customer-service"
                  onClick={handleMobileLinkClick}
                  className={Classes.mobile_link}
                >
                  <span>Customer Service</span>
                </Link>
                <Link to="/registry" onClick={handleMobileLinkClick} className={Classes.mobile_link}>
                  <span>Registry</span>
                </Link>
                <Link
                  to="/gift-cards"
                  onClick={handleMobileLinkClick}
                  className={Classes.mobile_link}
                >
                  <span>Gift Cards</span>
                </Link>
                <Link to="/sell" onClick={handleMobileLinkClick} className={Classes.mobile_link}>
                  <span>Sell</span>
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
