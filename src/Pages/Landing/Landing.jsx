import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiShield, FiTruck, FiRotateCcw } from "react-icons/fi";
import LayOut from "../../Components/LayOut/LayOut";
import Loader from "../../Components/Loader/Loader";
import Carousel from "../../Components/Carousel/Carousel";
import Category from "../../Components/Category/Category";
import ProductSection from "../../Components/Product/ProductSection";
import { fetchAllProducts } from "../../Api/products";
import classes from "./Landing.module.css";

function Landing() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    fetchAllProducts(60)
      .then((mapped) => {
        setProducts(mapped);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    if (isLoading) return undefined;
    const id = window.location.hash.slice(1);
    if (!id) return undefined;

    const frame = requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    return () => cancelAnimationFrame(frame);
  }, [isLoading]);

  const sections = useMemo(() => {
    const bestSellerPool = products.filter(
      (product) => (product.rating?.rate || 0) >= 4.4
    );
    const trendingPool = products.filter(
      (product) => (product.rating?.count || 0) >= 80
    );
    const offerPool = products.filter(
      (product) => (product.discountPercentage || 0) >= 8
    );

    const bestSellers = (bestSellerPool.length ? bestSellerPool : products).slice(0, 10);
    const newArrivals = [...products]
      .sort((a, b) => Number(b.id) - Number(a.id))
      .slice(0, 10);
    const trending = (trendingPool.length ? trendingPool : products.slice(12)).slice(0, 10);
    const offers = (offerPool.length ? offerPool : products.slice(24)).slice(0, 10);

    return { bestSellers, newArrivals, trending, offers };
  }, [products]);

  return (
    <LayOut>
      <Carousel />
      <Category />

      <section className={classes.promo_banner} aria-label="NEXORA member offer">
        <div className={classes.promo_inner}>
          <div>
            <p className={classes.promo_eyebrow}>Member week</p>
            <h2>Better finds, faster delivery, clearer value.</h2>
            <p>
              Explore rotating deals and curated collections across technology,
              fashion, home and more.
            </p>
          </div>
          <div className={classes.promo_actions}>
            <Link to="/category/deals" className={classes.promo_primary}>
              Shop deals <FiArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/#new-arrivals" className={classes.promo_secondary}>
              New arrivals
            </Link>
          </div>
        </div>
        <div className={classes.promo_points}>
          <span>
            <FiTruck size={16} aria-hidden="true" /> Fast delivery
          </span>
          <span>
            <FiShield size={16} aria-hidden="true" /> Secure checkout
          </span>
          <span>
            <FiRotateCcw size={16} aria-hidden="true" /> Easy returns
          </span>
        </div>
      </section>

      {isLoading ? (
        <Loader />
      ) : (
        <>
          <ProductSection
            id="best-sellers"
            eyebrow="Most loved"
            title="Best sellers"
            subtitle="Top-rated products shoppers keep coming back for."
            products={sections.bestSellers}
            variant="rail"
          />
          <ProductSection
            id="new-arrivals"
            eyebrow="Just landed"
            title="New arrivals"
            subtitle="Fresh products added to the NEXORA catalog."
            products={sections.newArrivals}
            variant="rail"
          />
          <ProductSection
            id="trending"
            eyebrow="Popular now"
            title="Trending products"
            subtitle="High-engagement picks moving quickly across the store."
            products={sections.trending}
            variant="rail"
          />
          <ProductSection
            id="special-offers"
            eyebrow="Limited time"
            title="Special offers"
            subtitle="Discounted products with strong ratings and clear value."
            products={sections.offers}
            variant="grid"
            viewAllTo="/category/deals"
            viewAllLabel="View all deals"
          />
        </>
      )}
    </LayOut>
  );
}

export default Landing;
