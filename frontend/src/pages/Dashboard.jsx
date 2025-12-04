import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);

  const user = JSON.parse(atob(localStorage.getItem("token").split(".")[1]));

  useEffect(() => {
    api.get(`/bookings/${user.id}`).then((res) => setBookings(res.data));
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Your Bookings</h1>

        {bookings.map((b) => (
          <div key={b._id} className="border p-4 mb-3 shadow">
            <p><strong>Status:</strong> {b.status}</p>
            <p><strong>Issue:</strong> {b.issueDescription}</p>
          </div>
        ))}
      </div>
    </>
  );
}

