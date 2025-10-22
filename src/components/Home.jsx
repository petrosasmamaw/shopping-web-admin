// src/components/home.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../components/supabase/supabaseClient";
import Statstics from "./statstics";

const Home = ({ user }) => {
  const [orders, setOrders] = useState([]);
  const [isAdminView, setIsAdminView] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      let query = supabase.from("orders").select("*").order("order_date", { ascending: false });

      if (!isAdminView && user?.id) {
        query = query.eq("user_id", user.id); // customer sees only own orders
      }

      const { data, error } = await query;

      if (error) {
        console.error("Fetch orders error:", error);
        setOrders([]);
      } else {
        setOrders(data || []);
      }
    };

    fetchOrders();
  }, [user, isAdminView]);

  if (!user) return <p>Please login to view your orders.</p>;

  const fmtUsd = (n) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(n || 0));

  return (
    <div>
      <Statstics />
      <h2>📦 Orders {isAdminView ? "(Admin View)" : "(My Orders)"}</h2>

      {/* Admin toggle button */}
      <button
        onClick={() => setIsAdminView(prev => !prev)}
        className="px-3 py-1 rounded bg-purple-600 hover:bg-purple-700 text-white mb-4"
      >
        {isAdminView ? "Switch to My Orders" : "Switch to Admin View"}
      </button>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => {
          const items = Array.isArray(order.cart_data) ? order.cart_data : [];
          const itemNames = Array.isArray(order.item_names) ? order.item_names : [];

          return (
            <div key={order.id} className="order-card">
              <p><b>Date:</b> {order.order_date ? new Date(order.order_date).toLocaleString() : "-"}</p>
              <p><b>Total:</b> {fmtUsd(order.total_price)}</p>
              <p><b>Status:</b> {order.status || "-"}</p>
              {isAdminView && <p><b>Customer:</b> {order.user_email || "-"}</p>}
              
              {/* Display item names at the top */}
              <p><b>Items:</b> {itemNames.join(", ")}</p>

              {/* Optional: detailed cart items with quantity & price */}
              <ul>
                {items.map((item, idx) => (
                  <li key={item.id ?? idx}>
                    {item.title} (x{item.quantity}) - {fmtUsd(item.price)}
                  </li>
                ))}
              </ul>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Home;
