import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import "./App.css";


export default function App() {
  const token = localStorage.getItem("token");
  const [showRegister, setShowRegister] = useState(false);

  if (token) {
    return <Dashboard />;
  }

  return (
    <div style={{ padding: "20px" }}>
      {showRegister ? <Register /> : <Login />}

      <br />

      <button onClick={() => setShowRegister(!showRegister)}>
        {showRegister ? "Go to Login" : "Go to Register"}
      </button>
    </div>
  );
}
