import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function BookService() {
  const [form, setForm] = useState({
    userId: "",
    productId: "",
    issueDescription: "",
    scheduledSlot: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/bookings", form);
      alert("Booking Created!");
    } catch (err) {
      alert("Error booking service");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-lg mx-auto mt-10 shadow p-6">
        <h1 className="text-xl font-bold mb-4">Book a Service</h1>

        <form onSubmit={submit} className="space-y-3">
        
          <input
            className="w-full border p-2"
            placeholder="User ID"
            onChange={(e) => setForm({ ...form, userId: e.target.value })}
          />

          <input
            className="w-full border p-2"
            placeholder="Product ID"
            onChange={(e) => setForm({ ...form, productId: e.target.value })}
          />

          <textarea
            className="w-full border p-2"
            placeholder="Issue Description"
            onChange={(e) => setForm({ ...form, issueDescription: e.target.value })}
          />

          <input
            className="w-full border p-2"
            placeholder="Preferred Slot"
            onChange={(e) => setForm({ ...form, scheduledSlot: e.target.value })}
          />

          <button className="bg-blue-600 w-full text-white p-2 rounded">
            Submit Booking
          </button>
        </form>
      </div>
    </>
  );
}

