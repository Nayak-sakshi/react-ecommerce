import { Link, useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const cartKey = user ? `cart_${user.email}` : null;
  const cart = user ? JSON.parse(localStorage.getItem(cartKey)) || [] : [];

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <nav className="nav">
      <div className="brand">E-Commerce</div>

      <div className="links">
        {user && <span className="username">Hello, {user.email}</span>}

        {user && <Link to="/dashboard">Dashboard</Link>}
        {user && <Link to="/cart">Cart ({cart.length})</Link>}

        {!user && <Link to="/">Login</Link>}
        {!user && <Link to="/register">Register</Link>}

        {user && <button className="btn-link" onClick={logout}>Logout</button>}
      </div>
    </nav>
  );
}
