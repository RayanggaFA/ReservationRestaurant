import { useEffect, useState } from "react";
import axios from "axios";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/orders", {
      headers: {
  'Authorization': 'Bearer $token',
}
    })
    .then(res => setOrders(res.data))
    .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Riwayat Pesanan</h2>
      <ul>
        {orders.map(order => (
          <li key={order.id}>
            Pesanan #{order.id} - Total: Rp{order.total} - Status: {order.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
