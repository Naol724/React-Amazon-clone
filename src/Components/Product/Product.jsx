import React, { useState, useEffect } from "react";
import Loader from "../Loader/Loader";
import ProductCard from "./ProductCard";
import Classes from "./Product.module.css";
import { fetchAllProducts } from "../../Api/products";

function Product() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);

    fetchAllProducts(48)
      .then((mapped) => {
        setProducts(mapped);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setIsLoading(false);
      });
  }, []);

  return (
    <section className={Classes.products_section}>
      <div className={Classes.section_header}>
        <div>
          <h2>Recommended for you</h2>
          <p>Curated picks from NEXORA&apos;s most popular products</p>
        </div>
      </div>

      {isLoading ? (
        <Loader />
      ) : (
        <div className={Classes.products_container}>
          {products.map((singleProduct) => (
            <ProductCard
              renderAdd={true}
              product={singleProduct}
              key={singleProduct.id}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Product;
