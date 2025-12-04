import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get("/products").then((res) => setProducts(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-6 grid grid-cols-3 gap-4">

        {products.map((p) => (
          <div key={p._id} className="border p-3 shadow">
            <h2 className="font-bold text-xl">{p.modelName}</h2>
            <p>Brand: {p.brand}</p>
            <p className="font-bold">₹{p.price}</p>
          </div>
        ))}

      </div>
    </>
  );
}

