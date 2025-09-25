import { useState } from "react";
import axios from "axios";

export default function Reservation() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);

  const handleReservation = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/api/reservations", {
        date,
        time,
        guests,
      }, {
        headers: {
  'Authorization': 'Bearer $token',
}
      });
      alert("Reservasi berhasil!");
    } catch (err) {
      alert("Reservasi gagal!");
    }
  };

  return (
    <form onSubmit={handleReservation}>
      <input type="date" onChange={(e) => setDate(e.target.value)} />
      <input type="time" onChange={(e) => setTime(e.target.value)} />
      <input type="number" min="1" onChange={(e) => setGuests(e.target.value)} />
      <button type="submit">Reservasi</button>
    </form>
  );
}
