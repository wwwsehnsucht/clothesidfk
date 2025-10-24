import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext.jsx";
import "./AuthPage.css";
import { api } from "./api/api.js";

function AuthPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    const response = await api.login(username, password);

    if (response.token) {
      login(response.token);
      navigate("/loggedin");
    }
  };

  return (
    <div className="god_save_me">
      <div className="whos_god">
        <div className="fields">
          <p>Authorization</p>
          <div className="inputs">
            <form onSubmit={handleLogin}>
              <input
                className="login"
                placeholder="Enter your username... (banana)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                className="password"
                type="password"
                placeholder="Enter your password... (bananapassword)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div className="buttonRelated">
                <button className="authorizebutton" type="submit">
                  <p>LOG IN</p>
                </button>
                <p className="pp">
                  im way too lazy to create account creation (so there's only
                  one acc) + i got 5 days deadline to make this shit im srry
                </p>
              </div>
            </form>
            <p className="copyright">
              2025 wwwsehnsucht, all rights NOT reserved
            </p>
          </div>
        </div>
        <img className="guh" src="src\assets\govno.png"></img>
      </div>
    </div>
  );
}

export default AuthPage;
