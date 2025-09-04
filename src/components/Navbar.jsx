import React from "react";
import { Telescope } from "lucide-react";

function Navbar() {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
      <h1 style={{ fontSize: "22px", display: "flex", alignItems: "center" }}>
        <Telescope style={{ marginRight: "10px" }} /> Multi-Messenger Dashboard
      </h1>
    </div>
  );
}

export default Navbar;
