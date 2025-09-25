import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Reservation from "./pages/Reservation";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
        {/* Navbar */}
        <nav className="bg-white shadow-md">
          <div className="container mx-auto px-4 py-3 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              RestoApp
            </Link>
            <div className="space-x-4">
              <Link to="/reservation" className="hover:text-blue-500">
                Reservation
              </Link>
              <Link to="/menu" className="hover:text-blue-500">
                Menu
              </Link>
              <Link to="/orders" className="hover:text-blue-500">
                Orders
              </Link>
              <Link to="/login" className="hover:text-blue-500">
                Login
              </Link>
              <Link to="/register" className="hover:text-blue-500">
                Register
              </Link>
            </div>
          </div>
        </nav>

        {/* Pages */}
        <main className="flex-grow container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<h1 className="text-3xl font-bold text-center">Welcome to RestoApp 🚀</h1>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-gray-200 py-4 mt-8">
          <div className="container mx-auto text-center text-sm">
            © 2025 RestoApp. All rights reserved.
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
