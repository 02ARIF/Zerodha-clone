import React, { useEffect, useState } from "react";
import axios from "axios";
import { API } from "../config";
const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/myOrders`, { withCredentials: true })
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err.message));
  }, []);

  if (orders.length === 0) {
    return (
      <div className="orders">
        <div className="no-orders">
          <p>You haven't placed any orders yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="order-table">
      <table>
        <thead>
          <tr><th>Instrument</th><th>Qty.</th><th>Price</th><th>Mode</th></tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o.name}</td><td>{o.qty}</td><td>{o.price}</td><td>{o.mode}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;