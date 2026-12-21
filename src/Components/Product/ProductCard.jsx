import React, { useContext } from "react";
import Rating from "@mui/material/Rating";
import CurrencyFormat from "../CurrencyFormat/CurrencyFormat";
import Classes from "./Product.module.css";
import { Link, useNavigate } from "react-router-dom";
import { DataContext } from "../DataProvider/DataContext";
import { Type } from "../../Utility/action.Type";

function ProductCard({
  product,
  flex,
  renderDesc,
  renderAdd,
  detail,
  renderBuyNow,
}) {
  const [, dispatch] = useContext(DataContext);
  const navigate = useNavigate();

  if (!product) {
    return null;
  }

  const { id, image, title, rating, price, description, brand, discountPercentage } = product;

  const addToCart = () => {
    dispatch({
      type: Type.ADD_TO_BASKET,
      item: {
        image,
        title,
        id,
        rating,
        price,
        description,
      },
    });
  };

  const buyNow = () => {
    addToCart();
    navigate("/payments");
  };

  return (
    <article
      className={`${Classes.card_container} ${flex ? Classes.product_flexed : ""} ${
        detail ? Classes.detail_mode : ""
      }`}
    >
      <div className={Classes.image_container}>
        {discountPercentage > 0 && (
          <span className={Classes.discount_badge}>
            -{Math.round(discountPercentage)}%
          </span>
        )}
        <Link to={`/products/${id}`}>
          <img src={image} alt={title} className={Classes.img_container} loading="lazy" />
        </Link>
      </div>

      <div className={Classes.content_container}>
        <Link to={`/products/${id}`} className={Classes.title_link}>
          <h3 className={Classes.head3}>{title}</h3>
        </Link>

        {renderDesc && (
          <p className={Classes.description}>
            {description || "No description available"}
          </p>
        )}

        {brand && <span className={Classes.brand}>{brand}</span>}

        <div className={Classes.rating}>
          <Rating
            value={rating?.rate || 0}
            precision={0.1}
            size="small"
            readOnly
          />
          <small className={Classes.rating_count}>({rating?.count || 0})</small>
        </div>

        <div className={Classes.price_container}>
          <CurrencyFormat amount={price} />
        </div>

        {renderAdd && (
          <button type="button" className={Classes.button} onClick={addToCart}>
            Add to cart
          </button>
        )}

        {renderBuyNow && (
          <button
            type="button"
            className={`${Classes.button} ${Classes.buy_now}`}
            onClick={buyNow}
          >
            Buy now
          </button>
        )}
      </div>
    </article>
  );
}

export default ProductCard;
