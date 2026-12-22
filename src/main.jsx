// Uygulamanın giriş noktası: App bileşenini sayfadaki #root kutusuna çizer
import { StrictMode } from "react";            // geliştirmede olası hataları uyaran sarmalayıcı
import { createRoot } from "react-dom/client"; // React 19'da sayfaya çizim başlatan fonksiyon
import App from "./App.jsx";                   // ana bileşen
import "./stil.css";                           // tüm sitenin stilleri

createRoot(document.getElementById("root")).render( // #root kutusunu bul ve içine çiz
  <StrictMode>
    <App />
  </StrictMode>
);
