// Vite ayar dosyası: React eklentisini açar
import { defineConfig } from "vite";          // Vite'ın ayar fonksiyonu
import react from "@vitejs/plugin-react";     // JSX'i tarayıcının anlayacağı koda çeviren eklenti

export default defineConfig({                 // ayarları dışa ver
  plugins: [react()],                         // React eklentisini kullan
});
