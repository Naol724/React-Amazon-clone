import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import ProductCard from "./ProductCard";
import Classes from "./Product.module.css";

function ProductSection({
  id,
  eyebrow,
  title,
  subtitle,
  products = [],
  variant = "grid",
  viewAllTo,
  viewAllLabel = "View all",
}) {
  if (!products.length) return null;

  const isRail = variant === "rail";

  return (
    <section id={id} className={Classes.products_section}>
      <div className={Classes.section_header}>
        <div>
          {eyebrow && <p className={Classes.section_eyebrow}>{eyebrow}</p>}
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {viewAllTo && (
          <Link to={viewAllTo} className={Classes.section_link}>
            {viewAllLabel}
            <FiArrowRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>

      <div
        className={isRail ? Classes.products_rail : Classes.products_container}
      >
        {products.map((product) =>
          isRail ? (
            <div key={product.id} className={Classes.rail_item}>
              <ProductCard product={product} renderAdd={true} />
            </div>
          ) : (
            <ProductCard
              key={product.id}
              product={product}
              renderAdd={true}
            />
          )
        )}
      </div>
    </section>
  );
}

export default ProductSection;
