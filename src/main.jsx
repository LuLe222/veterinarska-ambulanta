// Ulazna točka: usmjerivač (BrowserRouter) i središnje stanje (DataProvider) obuhvaćaju cijelu aplikaciju.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { DataProvider } from "./store/DataContext.jsx";
import App from "./App.jsx";
import "./styles/index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* future: uključuje ponašanje React Routera v7 već sada (i uklanja upozorenja u konzoli) */}
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <DataProvider>
        <App />
      </DataProvider>
    </BrowserRouter>
  </StrictMode>,
);
