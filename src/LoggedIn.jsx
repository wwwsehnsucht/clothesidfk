import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext.jsx";
import "./LoggedIn.css";
import { api } from "./api/api.js";

function LoggedIn() {
  const [itemId, setItemId] = useState("");
  const [itemName, setItemName] = useState("");
  const [itemDescription, setItemDescription] = useState("");
  const [itemPrice, setItemPrice] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [currentItem, setCurrentItem] = useState(null);
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      navigate("/auth");
      return;
    }

    api.verifyToken().then((response) => {
      if (!response.valid) {
        logout();
        navigate("/auth");
      }
    });
  }, [navigate, logout]);

  const handleItemIdChange = async (e) => {
    const id = e.target.value;
    setItemId(id);

    if (id && id >= 1 && id <= 4) {
      const item = await api.getItem(id);
      setCurrentItem(item);
      setItemName(item.name);
      setItemDescription(item.description || "");
      setItemPrice(item.price);
    } else {
      setCurrentItem(null);
      setItemName("");
      setItemDescription("");
      setItemPrice("");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    } else {
      setSelectedFile(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const itemData = {
        name: itemName,
        description: itemDescription,
        price: parseFloat(itemPrice),
      };

      console.log("Submitting item update:", {
        itemId,
        itemData,
        selectedFile,
      });

      const response = await api.updateItem(itemId, itemData, selectedFile);

      if (response.item) {
        setCurrentItem(response.item);
        setSelectedFile(null);
        const fileInput = document.querySelector(".inputFile");
        if (fileInput) fileInput.value = "";
        alert("Item updated successfully!");
      }
    } catch (error) {
      console.error("Error updating item:", error);
      alert(`Error updating item: ${error.message}`);
    }
  };

  return (
    <div className="idk">
      <div className="mainShit">
        <div className="Items">
          <div className="Titles">
            <img className="pfp" src="src\assets\account.png"></img>
            <div className="WelcomeAndStatus">
              <p className="Welcome">Welcome, user.</p>
              <p className="Status">
                Status: Admin (there is no other stauts lmao)
              </p>
            </div>
          </div>
          <div className="actualGUI">
            <div className="editItems">
              <div className="contents">
                <p className="itemTitle">CHANGE ITEM:</p>
                <label className="wack">
                  ID: (count cards from left to right on the main page)
                </label>
                <input
                  className="inputID"
                  type="number"
                  min="1"
                  max="4"
                  value={itemId}
                  onChange={handleItemIdChange}
                />
                <br></br>
                <label>Item Name:</label>
                <input
                  className="descInput"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="Enter item name"
                />
                <br></br>
                <label>Image: (any size, max 5MB)</label>
                <input
                  className="inputFile"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                />
                <div className="desc">
                  <p>Description:</p>
                  <input
                    className="descInput"
                    value={itemDescription}
                    onChange={(e) => setItemDescription(e.target.value)}
                    placeholder="Enter item description"
                  />
                </div>
                <div className="price">
                  <p className="wth_it_lost_its_font">Price:</p>
                  <input
                    className="PriceInput"
                    type="number"
                    step="0.01"
                    value={itemPrice}
                    onChange={(e) => setItemPrice(e.target.value)}
                    placeholder="Enter price"
                  />
                </div>
              </div>
            </div>
            <div className="watafak">
              <button className="submitChanges" onClick={handleSubmit}>
                SUBMIT
              </button>
              <button
                className="logoutBtn"
                onClick={() => {
                  logout();
                  navigate("/auth");
                }}
              >
                Log out...
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoggedIn;
