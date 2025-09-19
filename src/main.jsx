import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CartApp } from "./CartApp";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CartApp />
    </BrowserRouter>
  </StrictMode>
);
