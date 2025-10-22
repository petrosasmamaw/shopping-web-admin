import React, { useEffect, useState } from "react";
import { supabase } from "../components/supabase/supabaseClient";

const Statistics = () => {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const { data: ordersData, error } = await supabase.from("orders").select("user_email, total_price");
        if (error) throw error;

        setTotalOrders(ordersData.length);
        setTotalRevenue(ordersData.reduce((sum, o) => sum + Number(o.total_price || 0), 0));

        const uniqueUsers = [...new Set(ordersData.map(o => o.user_email))].length;
        setTotalUsers(uniqueUsers);

      } catch (err) {
        console.error("Error fetching statistics:", err);
      }
    };

    fetchStatistics();
  }, []);

  const fmtUsd = n =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

  return (
    <div className="card">
      <h2>📊 Shop Statistics</h2>
      <p><b>Total Users:</b> {totalUsers}</p>
      <p><b>Total Orders:</b> {totalOrders}</p>
      <p><b>Total Revenue:</b> {fmtUsd(totalRevenue)}</p>
    </div>
  );
};

export default Statistics;
