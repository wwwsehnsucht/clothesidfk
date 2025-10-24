import React from "react";
import "./CartItem.css";

function CartItem({ item, onRemove }) {
  return (
    <div className="cartItem">
      <div className="imageHandl">
        {item.image_url && (
          <img
            src={
              item.image_url.startsWith("http")
                ? item.image_url
                : `http://localhost:3001${item.image_url}`
            }
            alt={item.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        )}
      </div>
      <div className="visual">
        <p className="nameHandler">{item.name}</p>
        <div className="descHand">
          <p className="desccc">{item.description || "No description"}</p>
        </div>
        <div className="iHopeItsTheFinalChange">
          <p className="priceee">${item.price}</p>
          <button className="removeBtn" onClick={onRemove}>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
