# Uğur Enes Yalvaçlı · Portfolyo

React + Vite ile yapılmış kişisel portfolyo sitesi. Türkçe / İngilizce ve koyu / açık tema geçişi var.

## Yazıları değiştirmek
Tüm metinler `src/veri.js` dosyasında. Fotoğraf için `public/foto.jpg` dosyasını ekle (dikey, 4:5 oranı iyi durur); yoksa baş harfler görünür.

## Bilgisayarda çalıştırmak
```bash
npm install      # paketleri bir kez kur
npm run dev      # http://localhost:5173 adresinde açılır, kaydettikçe yenilenir
```

## Vercel'e deploy
1. Bu klasörü GitHub'da yeni bir repoya gönder (`portfolyo`).
2. vercel.com → GitHub ile giriş → **Add New → Project** → repoyu seç → **Deploy**. Vite'ı kendisi tanır, ayar gerekmez.
3. Her `git push` sonrası site kendiliğinden güncellenir.

## Alan adını bağlamak (ugurenesyalvacli.com)
Vercel'de proje → **Settings → Domains** → alan adını ekle. Vercel'in gösterdiği DNS kayıtlarını alan adını aldığın firmanın panelinde (ör. Cloudflare → DNS) oluştur.
