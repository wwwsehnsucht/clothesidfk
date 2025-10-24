import "./ItemCard.css";
import { useNavigate } from "react-router-dom";
import { api } from "./api/api.js";

function ItemCard({ item, itemIndex }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/item/${itemIndex}`);
  };

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    try {
      await api.addToCart(item.id);
      alert("Item added to cart!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Error adding item to cart");
    }
  };

  return (
    <div className="mainCard" onClick={handleCardClick}>
      <div className="pictureSlot">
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
      <div className="otherShit">
        <p className="itemTitle">{item.name}</p>
        <p className="price">$ {item.price}</p>
        <button className="cartAdd" onClick={handleAddToCart}>
          <p>ADD TO CART</p>
        </button>
      </div>
    </div>
  );
}

export default ItemCard;
