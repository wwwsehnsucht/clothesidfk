import "./desuwize.css";
import ItemCard from "./ItemCard.jsx";
import { useState, useEffect } from "react";
import { api } from "./api/api.js";

function Desuwize() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      const data = await api.getItems();
      setItems(data);
    };

    fetchItems();
  }, []);

  return (
    <div className="Batya">
      <div className="Main">
        <div className="Items">
          {items.map((item, index) => (
            <ItemCard key={item.id} item={item} itemIndex={index + 1} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Desuwize;
