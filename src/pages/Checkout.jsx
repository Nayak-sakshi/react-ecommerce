import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const cartKey = user ? `cart_${user.email}` : null;

  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (user) {
      const savedCart = JSON.parse(localStorage.getItem(cartKey)) || [];
      setCart(savedCart);
    }
  }, [cartKey, user]);

  const total = cart.reduce(
    (sum, item) => sum + item.quantity * Number(item.price),
    0
  );

  const handlePlaceOrder = () => {
    if (!address.trim() || !phone.trim()) {
      alert("Please fill all fields");
      return;
    }

    // Save order
    const order = {
      id: Date.now(),
      user: user.email,
      items: cart,
      total,
      address,
      phone,
      date: new Date().toLocaleString()
    };

    // Save orders list
    const allOrders =
      JSON.parse(localStorage.getItem(`orders_${user.email}`)) || [];

    allOrders.push(order);

    localStorage.setItem(`orders_${user.email}`, JSON.stringify(allOrders));

    // Clear cart
    localStorage.setItem(cartKey, JSON.stringify([]));

    alert("Order placed successfully!");
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <h2>Checkout</h2>

      <div className="card" style={{ padding: "20px", marginBottom: "20px" }}>
        <h3>Your Details</h3>

        <label>Shipping Address</label>
        <textarea
          placeholder="Enter full address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows="3"
        ></textarea>

        <label>Phone Number</label>
        <input
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <h3 style={{ marginTop: "20px" }}>Order Summary</h3>

        {cart.length === 0 && <p>No items in cart.</p>}

        {cart.map((item, index) => (
          <div key={index} className="cart-item" style={{ marginBottom: "10px" }}>
            <img src={item.image} alt={item.title} />

            <div>
              <div className="cart-title">{item.title}</div>
              <div>₹{item.price}</div>
              <div>Quantity: {item.quantity}</div>
            </div>
          </div>
        ))}

        {cart.length > 0 && (
          <>
            <h3>Total: ₹{total.toFixed(2)}</h3>
            <button className="btn" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}
