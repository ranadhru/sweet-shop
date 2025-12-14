import api from "../api";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/sweets")
      .then(res => setSweets(res.data))
      .catch(err => setError("Backend not reachable"));
  }, []);

  return (
    <>
      <h2>Sweet Shop</h2>
      {error && <p style={{color:"red"}}>{error}</p>}
      {sweets.map(s => (
        <div key={s._id}>
          {s.name} – ₹{s.price} – Qty {s.quantity}
        </div>
      ))}
    </>
  );
}
