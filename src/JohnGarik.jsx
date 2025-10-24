// я сначала предусматривал страницу с любимыми товарами и выбор региона,
// но мне оказалось очень сложным это все уместить в делайн, srry :(

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext.jsx";
import "./JohnGarik.css";

function JohnGarik() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <>
      <div className="s_vami_restorator_i_eto_versus_battle_poshumim_b">
        <Link to="/" className="logo">
          clothesidfk&#123;&#125;
        </Link>
        <div className="selectors">
          <button className="cart" onClick={() => navigate("/cart")}>
            <img src="src/assets/ShoppingCart.svg" alt="Cart" />
          </button>
          <button
            className="user"
            onClick={() => navigate(isAuthenticated ? "/loggedin" : "/auth")}
          >
            <img src="src/assets/User.svg" alt="User" />
          </button>
        </div>
      </div>
      <hr className="header-separator" />
    </>
  );
}

export default JohnGarik;
