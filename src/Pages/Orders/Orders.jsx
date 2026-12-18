import { useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import Layout from "../../Components/LayOut/LayOut";
import { db } from "../../Utility/firebase";
import { DataContext } from "../../Components/DataProvider/DataContext";
import classes from "./Orders.module.css";

import ProductCard from "../../Components/Product/ProductCard";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [{ user }] = useContext(DataContext);
  const location = useLocation();
  const [dismissedMessageKey, setDismissedMessageKey] = useState(null);
  const successMessage = location.state?.message;
  const showSuccessMessage = Boolean(
    successMessage && dismissedMessageKey !== location.key
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!successMessage) return undefined;

    const timer = setTimeout(() => {
      setDismissedMessageKey(location.key);
    }, 5000);

    return () => clearTimeout(timer);
  }, [successMessage, location.key]);

  useEffect(() => {
    if (!user) return undefined;

    const ordersQuery = query(
      collection(db, "users", user.uid, "orders"),
      orderBy("created", "desc")
    );

    const unsubscribe = onSnapshot(
      ordersQuery,
      (snapshot) => {
        setOrders(
          snapshot.docs.map((orderDoc) => ({
            id: orderDoc.id,
            data: orderDoc.data(),
          }))
        );
      },
      (error) => {
        console.error("Error fetching orders:", error);
      }
    );

    return () => unsubscribe();
  }, [user]);

  return (
    <Layout>
      <section className={classes.container}>
        <div className={classes.orderContainer}>
          
          {showSuccessMessage && (
            <div className={classes.success} role="status">
              <h3>{location.state?.message}</h3>
            </div>
          )}

          <h2>Your Orders</h2>

          {orders.length === 0 && (
            <p className={classes.no_orders}>No orders found yet.</p>
          )}

          {orders.map((order) => (
            <div key={order.id} className={classes.order_item}>
              <div className={classes.order_header}>
                <div className={classes.order_info}>
                  <h3>Order #{order.id.slice(-8)}</h3>
                  <p className={classes.order_date}>
                    {new Date(order.data.created * 1000).toLocaleDateString()}
                  </p>
                </div>
                <div className={classes.order_total}>
                  <span className={classes.total_label}>Total:</span>
                  <span className={classes.total_amount}>
                    ${(order.data.amount / 100).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className={classes.order_items}>
                {order.data.basket?.map((item, index) => {
                  // Ensure the item has the correct structure for ProductCard
                  const productData = {
                    id: item.id,
                    image: item.image,
                    title: item.title,
                    rating: item.rating || item.rate || { rate: 0, count: 0 },
                    price: item.price,
                    description: item.description,
                    amount: item.amount // quantity
                  };

                  return (
                    <div key={index} className={classes.order_product}>
                      <ProductCard
                        product={productData}
                        flex={true}
                        renderDesc={true}
                        renderAdd={false}
                      />
                      <div className={classes.quantity_info}>
                        <span className={classes.quantity_label}>Qty:</span>
                        <span className={classes.quantity_value}>{item.amount}</span>
                        <span className={classes.item_total}>
                          ${(item.price * item.amount).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  );
                }) || <p className={classes.no_items}>No items in this order</p>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export default Orders;
