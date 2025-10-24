/*
bruh
*/

import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import JohnGarik from "./JohnGarik.jsx";
import Desuwize from "./Desuwize.jsx";
import AuthPage from "./AuthPage.jsx";
import Cart from "./Cart.jsx";
import ItemPage from "./ItemPage.jsx";
import LoggedIn from "./LoggedIn.jsx";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <JohnGarik />
          <Routes>
            <Route path="/" element={<Desuwize />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/item/:id" element={<ItemPage />} />
            <Route path="/loggedin" element={<LoggedIn />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
