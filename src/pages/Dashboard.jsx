import React, { useEffect, useState } from "react";
import { products } from "../data/products";

export default function Dashboard() {
  const [items, setItems] = useState([]);

  const user = JSON.parse(localStorage.getItem("currentUser"));
  const cartKey = user ? `cart_${user.email}` : null;

  useEffect(() => {
    if (!localStorage.getItem("products")) {
      localStorage.setItem("products", JSON.stringify(products));
    }

    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];

    const userCart = user
      ? JSON.parse(localStorage.getItem(cartKey)) || []
      : [];

    // Sync Added count = quantity in cart
    const synced = storedProducts.map((p) => {
      const inCart = userCart.find((c) => c.id === p.id);
      return { ...p, addedToCart: inCart ? inCart.quantity : 0 };
    });

    setItems(synced);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartKey]); // userCart removed → computed inside effect

  const updateProducts = (updatedList) => {
    localStorage.setItem("products", JSON.stringify(updatedList));
    setItems(updatedList);
  };

  const viewProduct = (id) => {
    const updated = items.map((p) =>
      p.id === id ? { ...p, views: p.views + 1 } : p
    );
    updateProducts(updated);
  };

  const addToCart = (item) => {
    if (!user) {
      alert("Please login first");
      return;
    }

    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    const existingItem = cart.find((p) => p.id === item.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));

    // sync addedToCart
    const qty = existingItem ? existingItem.quantity : 1;

    const updated = items.map((p) =>
      p.id === item.id ? { ...p, addedToCart: qty } : p
    );

    updateProducts(updated);
  };

  return (
    <div className="container">
      <h2>Products</h2>

      <div className="grid">
        {items.map((product) => (
          <div className="product-card card" key={product.id}>
            <img
              src={product.image}
              alt={product.title}
              onClick={() => viewProduct(product.id)}
            />

            <h3>{product.title}</h3>
            <p className="desc">{product.description}</p>

            <div className="meta">
              <div className="price">₹{product.price}</div>
              <div>Views: {product.views}</div>
              <div>Added: {product.addedToCart}</div>
            </div>

            <div className="actions">
              <button className="btn" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
