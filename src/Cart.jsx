import React, { useState, useEffect } from "react";
import CartItem from "./CartItem";
import "./Cart.css";
import { api } from "./api/api.js";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const fetchCartItems = async () => {
      const data = await api.getCartItems();
      setCartItems(data.items || []);
    };

    fetchCartItems();
  }, []);

  const handleRemoveItem = async (itemId) => {
    await api.removeFromCart(itemId);
    const data = await api.getCartItems();
    setCartItems(data.items || []);
  };

  return (
    <div className="cartPage">
      <div className="cartItems">
        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={() => handleRemoveItem(item.item_id)}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
