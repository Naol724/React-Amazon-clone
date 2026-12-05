import React, { useContext, useEffect } from 'react'
import LayOut from '../../Components/LayOut/LayOut';
import { DataContext } from '../../Components/DataProvider/DataProvider';
import ProductCard from '../../Components/Product/ProductCard'
import CurrencyFormat from '../../Components/CurrencyFormat/CurrencyFormat';
import { Link } from 'react-router-dom'
import Classes from './Cart.module.css'
import { Type } from '../../Utility/action.Type';
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

function Cart() {
  const [{ basket, user }, dispatch] = useContext(DataContext);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const total = basket.reduce((amount, item) => {
    return amount + item.price * item.amount;
  }, 0);

  const totalItems = basket.reduce((count, item) => count + item.amount, 0);

  const increment = (item) => {
    dispatch({
      type: Type.ADD_TO_BASKET,
      item,
    });
  };

  const decrement = (id) => {
    dispatch({
      type: Type.REMOVE_FROM_BASKET,
      id,
    });
  };

  return (
    <LayOut>
      <section className={Classes.container}>
        <div className={Classes.cart_container}>
          <p className={Classes.greeting}>
            Hello{user?.email ? `, ${user.email.split('@')[0]}` : ''}
          </p>
          <h1>Your shopping cart</h1>
          <p className={Classes.item_count}>
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </p>
          <hr />

          {basket?.length === 0 ? (
            <div className={Classes.empty_state}>
              <h2>Your Amazon Cart is empty</h2>
              <p>Browse products and add items to get started.</p>
              <Link to="/" className={Classes.shop_link}>
                Continue shopping
              </Link>
            </div>
          ) : (
            basket.map((item) => (
              <section key={item.id} className={Classes.cart_product}>
                <ProductCard
                  product={item}
                  renderDesc={true}
                  renderAdd={false}
                  flex={true}
                />
                <div className={Classes.btn_container} aria-label="Quantity controls">
                  <button
                    type="button"
                    className={Classes.btn}
                    onClick={() => increment(item)}
                    aria-label="Increase quantity"
                  >
                    <IoIosArrowUp size={22} />
                  </button>
                  <span>{item.amount}</span>
                  <button
                    type="button"
                    className={Classes.btn}
                    onClick={() => decrement(item.id)}
                    aria-label="Decrease quantity"
                  >
                    <IoIosArrowDown size={22} />
                  </button>
                </div>
              </section>
            ))
          )}
        </div>

        {basket?.length !== 0 && (
          <aside className={Classes.subtotal}>
            <div>
              <p>Subtotal ({totalItems} items):</p>
              <CurrencyFormat amount={total} />
            </div>
            <label className={Classes.gift_label}>
              <input type="checkbox" />
              <small>This order contains a gift</small>
            </label>
            <Link to="/payments">Proceed to checkout</Link>
          </aside>
        )}
      </section>
    </LayOut>
  );
}

export default Cart;
