import React, { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  const user = JSON.parse(localStorage.getItem("currentUser"));
  const cartKey = user ? `cart_${user.email}` : null;

  useEffect(() => {
    if (!user) return;

    const stored = JSON.parse(localStorage.getItem(cartKey)) || [];
    setCart(stored);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartKey]); // user is included because cartKey already depends on user

  const updateProductsAddedCount = (id, newQty) => {
    const products = JSON.parse(localStorage.getItem("products")) || [];

    const updatedProducts = products.map((p) =>
      p.id === id ? { ...p, addedToCart: newQty } : p
    );

    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  const removeItem = (index) => {
    let updated = [...cart];
    const p = updated[index];

    if (p.quantity > 1) {
      p.quantity -= 1;
      updateProductsAddedCount(p.id, p.quantity);
    } else {
      updateProductsAddedCount(p.id, 0);
      updated.splice(index, 1);
    }

    localStorage.setItem(cartKey, JSON.stringify(updated));
    setCart(updated);
  };

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="container">
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty</p>}

      <ul className="cart-list">
        {cart.map((item, index) => (
          <li className="cart-item" key={index}>
            <img src={item.image} alt={item.title} />

            <div>
              <div className="cart-title">{item.title}</div>
              <div>₹{item.price}</div>
              <div>Quantity: {item.quantity}</div>
            </div>

            <button className="btn-small" onClick={() => removeItem(index)}>
              Remove
            </button>
          </li>
        ))}
      </ul>

      {cart.length > 0 && (
        <div className="cart-actions">
          <h3>Total: ₹{total.toFixed(2)}</h3>
          <button className="btn">Checkout</button>
        </div>
      )}
    </div>
  );
}
