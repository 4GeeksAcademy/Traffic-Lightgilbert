import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import '../styles/index.css';

function LuzSemaforo() {
  const [color, setColor] = useState("red");

  return (
    <div className="traffic-light">
      <div
        className={`light red ${color === "red" ? "active" : ""}`}
        onClick={() => setColor("red")}
      ></div>

      <div
        className={`light yellow ${color === "yellow" ? "active" : ""}`}
        onClick={() => setColor("yellow")}
      ></div>

      <div
        className={`light green ${color === "green" ? "active" : ""}`}
        onClick={() => setColor("green")}
      ></div>
    </div>
  );
}


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LuzSemaforo />
  </React.StrictMode>
);
