
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// 🌠 Meteor Shower Background
const canvas = document.createElement("canvas");
canvas.id = "meteor-shower";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Meteor {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = 0;
    this.length = Math.random() * 80 + 20;
    this.speed = Math.random() * 10 + 6;
    this.size = Math.random() * 2 + 1;
  }

  draw() {
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x - this.length, this.y + this.length);
    ctx.strokeStyle = "#00eaff";
    ctx.lineWidth = this.size;
    ctx.stroke();
  }

  update() {
    this.x += this.speed;
    this.y += this.speed;
    if (this.y > canvas.height) this.reset();
    this.draw();
  }
}

let meteors = [];
for (let i = 0; i < 50; i++) meteors.push(new Meteor());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  meteors.forEach((m) => m.update());
  requestAnimationFrame(animate);
}

animate();
