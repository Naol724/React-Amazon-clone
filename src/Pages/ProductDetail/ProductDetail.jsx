import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import LayOut from "../../Components/LayOut/LayOut";
import Loader from "../../Components/Loader/Loader";
import ProductCard from "../../Components/Product/ProductCard";
import Classes from "./ProductDetail.module.css";
import { fetchProductById } from "../../Api/products";

function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loadedProductId, setLoadedProductId] = useState(null);
  const isLoading = loadedProductId !== productId;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let ignore = false;

    fetchProductById(productId)
      .then((mapped) => {
        if (ignore) return;
        setProduct(mapped);
        setLoadedProductId(productId);
      })
      .catch((err) => {
        if (ignore) return;
        console.log(err);
        setProduct(null);
        setLoadedProductId(productId);
      });

    return () => {
      ignore = true;
    };
  }, [productId]);

  return (
    <LayOut>
      <section className={Classes.product_detail_container}>
        <nav className={Classes.breadcrumb} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          {product?.category ? (
            <>
              <Link to={`/category/${product.category}`}>{product.category}</Link>
              <span>/</span>
            </>
          ) : null}
          <span>Product</span>
        </nav>

        {isLoading ? (
          <Loader />
        ) : product ? (
          <div className={Classes.product_detail_content}>
            <ProductCard
              product={product}
              flex={true}
              detail={true}
              renderDesc={true}
              renderAdd={true}
              renderBuyNow={true}
            />
          </div>
        ) : (
          <div className={Classes.not_found}>
            <h2>Product not found</h2>
            <Link to="/">Back to shopping</Link>
          </div>
        )}
      </section>
    </LayOut>
  );
}

export default ProductDetail;
