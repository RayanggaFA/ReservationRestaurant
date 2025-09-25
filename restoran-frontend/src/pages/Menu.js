import { useEffect, useState } from "react";
import axios from "axios";

export default function Menu() {
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/menus", {
      headers: {
  'Authorization': 'Bearer $token',
}
    })
    .then(res => setMenus(res.data))
    .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Daftar Menu</h2>
      <ul>
        {menus.map(menu => (
          <li key={menu.id}>{menu.name} - Rp{menu.price}</li>
        ))}
      </ul>
    </div>
  );
}
