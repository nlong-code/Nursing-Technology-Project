/*
 * Student: Norma Long
 * Assignment: Week 6 - Navigation
 * Date: December 1, 2026
 * Purpose: Starts the React application and enables page routing.
 */
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);