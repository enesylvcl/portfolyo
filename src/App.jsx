// Ana bileşen: üst menü, giriş (rota çizgisi ile), Hakkımda, Projeler (detay penceresi), Deneyim, Şu an, Gezdiklerim, İletişim
import { useEffect, useState } from "react";                       // durum ve yan etki kancaları
import { kisi, metin } from "./veri.js";                           // tüm yazılar veri.js'te

// localStorage engelliyse çökmesin diye güvenli okuma/yazma
const oku = (a, v) => { try { return localStorage.getItem(a) || v; } catch { return v; } };
const yaz = (a, d) => { try { localStorage.setItem(a, d); } catch { /* yoksay */ } };

const BOLUMLER = ["hakkimda", "projeler", "deneyim", "sertifika", "simdi", "gezi", "iletisim"]; // menü sırası

// Bölüm başlığı: küçük numara + büyük başlık (ör. "02 · Projeler")
function Baslik({ no, children }) {
  return (
    <div className="bolum-baslik belir">
      <span className="no">{String(no).padStart(2, "0")}</span>      {/* 01, 02 ... */}
      <h2>{children}</h2>
    </div>
  );
}

// Proje detay penceresi: Problem / Çözüm / Teknik / Öğrendiklerim + görseller
function ProjeDetay({ proje, t, kapat }) {
  useEffect(() => {                                                 // Esc tuşu pencereyi kapatsın
    const tus = (e) => e.key === "Escape" && kapat();
    window.addEventListener("keydown", tus);
    document.body.style.overflow = "hidden";                        // arkadaki sayfa kaymasın
    return () => { window.removeEventListener("keydown", tus); document.body.style.overflow = ""; };
  }, [kapat]);

  return (
    <div className="perde" onClick={kapat}>                         {/* boşluğa tıklayınca kapan */}
      <div className="pencere" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="kapat" onClick={kapat} aria-label={t.kapat}>✕</button>
        <div className="alt">{proje.alt}</div>
        <h3>{proje.ad}</h3>
        <div className="etiketler">{proje.teknolojiler.map((x) => <span key={x} className="etiket">{x}</span>)}</div>
        {["problem", "cozum", "teknik", "ogrendim"].map((k) => (     // dört başlık sırayla
          <div key={k} className="detay-blok">
            <h4>{t.detayBasliklar[k]}</h4>
            <p>{proje[k]}</p>
          </div>
        ))}
        {proje.gorseller.length > 0 && (                            // görsel varsa göster
          <div className="gorseller">{proje.gorseller.map((g) => <img key={g} src={g} alt={proje.ad} />)}</div>
        )}
        {proje.link && <a className="dugme ana-dugme" href={proje.link} target="_blank" rel="noreferrer">↗ {proje.link.replace(/^https?:\/\//, "")}</a>}
      </div>
    </div>
  );
}

// İletişim formu: Formspree adresi varsa oraya gönderir, yoksa e-posta uygulamasını açar
function Form({ t }) {
  const [durum, setDurum] = useState("");                           // "", "gonderiliyor", "tamam", "hata"
  const gonder = async (e) => {
    e.preventDefault();                                             // sayfa yenilenmesin
    const veri = new FormData(e.target);                            // formdaki alanlar
    if (!kisi.formAdresi) {                                         // servis yoksa e-posta uygulamasını aç
      const konu = encodeURIComponent("Portfolyo – " + veri.get("ad"));
      const govde = encodeURIComponent(veri.get("mesaj") + "\n\n" + veri.get("eposta"));
      window.location.href = `mailto:${kisi.eposta}?subject=${konu}&body=${govde}`;
      return;
    }
    setDurum("gonderiliyor");
    try {
      const cevap = await fetch(kisi.formAdresi, { method: "POST", body: veri, headers: { Accept: "application/json" } });
      setDurum(cevap.ok ? "tamam" : "hata");                        // başarılıysa teşekkür mesajı
      if (cevap.ok) e.target.reset();                               // alanları temizle
    } catch { setDurum("hata"); }
  };
  return (
    <form className="form kart belir" onSubmit={gonder}>
      <input name="ad" placeholder={t.form.ad} required />
      <input name="eposta" type="email" placeholder={t.form.eposta} required />
      <textarea name="mesaj" rows="5" placeholder={t.form.mesaj} required />
      <button className="dugme ana-dugme" disabled={durum === "gonderiliyor"}>{t.form.gonder}</button>
      {durum === "tamam" && <div className="form-not">{t.form.tamam}</div>}
      {durum === "hata" && <div className="form-not hata">{t.form.hata}</div>}
    </form>
  );
}

export default function App() {
  const [dil, setDil] = useState(() => oku("dil", "tr"));           // "tr" / "en"
  const [tema, setTema] = useState(() => oku("tema", "koyu"));      // "koyu" / "acik"
  const [aktif, setAktif] = useState("");                           // menüde vurgulanan bölüm
  const [acikProje, setAcikProje] = useState(null);                 // detayı açık projenin kimliği
  const [fotoVar, setFotoVar] = useState(true);                     // foto.jpg yoksa baş harfler
  const t = metin[dil];                                             // seçili dilin yazıları

  useEffect(() => { document.documentElement.dataset.tema = tema; yaz("tema", tema); }, [tema]); // temayı uygula
  useEffect(() => { document.documentElement.lang = dil; yaz("dil", dil); }, [dil]);             // dili uygula

  useEffect(() => {                                                 // kaydırırken: aktif bölüm + beliren öğeler
    const bolumGozcu = new IntersectionObserver(
      (g) => g.forEach((x) => x.isIntersecting && setAktif(x.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }                           // ekranın ortasındaki bölüm aktif
    );
    BOLUMLER.forEach((id) => { const el = document.getElementById(id); if (el) bolumGozcu.observe(el); });
    const belirGozcu = new IntersectionObserver(
      (g) => g.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("gorundu"); belirGozcu.unobserve(x.target); } }),
      { threshold: 0.12 }                                           // %12'si görününce bir kez belirsin
    );
    document.querySelectorAll(".belir").forEach((el) => belirGozcu.observe(el));
    return () => { bolumGozcu.disconnect(); belirGozcu.disconnect(); };
  }, [dil]);                                                        // dil değişince yeni öğeleri de izle

  return (
    <>
      {/* ÜST MENÜ */}
      <header className="ust">
        <a href="#" className="logo">{kisi.basHarfler}<span>.</span></a>   {/* başa dön */}
        <nav className="menu">
          {BOLUMLER.map((id) => (
            <a key={id} href={`#${id}`} className={aktif === id ? "secili" : ""}>{t.menu[id]}</a>
          ))}
        </nav>
        <div className="ayarlar">
          <button onClick={() => setDil(dil === "tr" ? "en" : "tr")} aria-label="Dil / Language">{dil === "tr" ? "EN" : "TR"}</button>
          <button onClick={() => setTema(tema === "koyu" ? "acik" : "koyu")} aria-label="Tema">{tema === "koyu" ? "☀" : "☾"}</button>
        </div>
      </header>

      <main>
        {/* GİRİŞ: isim + arkada kesik çizgili yol üzerinde yavaşça ilerleyen küçük nokta */}
        <section className="giris">
          <svg className="rota" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
            <path id="rotaYolu" d="M -20 340 C 300 60, 800 40, 1220 220" />  {/* kesik çizgili yay */}
            <g className="ucak">
              <circle r="4" />  {/* yol üzerinde ilerleyen nokta */}
              <animateMotion dur="26s" repeatCount="indefinite" rotate="auto">
                <mpath href="#rotaYolu" />
              </animateMotion>
            </g>
          </svg>
          <div className="giris-ic">
           <div className="giris-yazi-blok">
            <div className="konum">● {t.konum}</div>
            <h1>{kisi.ad}</h1>
            <div className="rol">{t.rol}</div>
            <p className="giris-yazi">{t.giris}</p>
            <div className="dugmeler">
              <a className="dugme ana-dugme" href="#projeler">{t.dugmeProje} →</a>
              <a className="dugme" href={kisi.cv} download>{t.dugmeCv} ↓</a>
            </div>
           </div>
            <div className="giris-foto">                         {/* giriş ekranındaki fotoğraf */}
              {fotoVar ? <img src={kisi.foto} alt={kisi.ad} onError={() => setFotoVar(false)} /> : <div className="foto-yer">{kisi.basHarfler}</div>}
            </div>
          </div>
        </section>

        {/* 01 HAKKIMDA */}
        <section id="hakkimda" className="bolum">
          <Baslik no={1}>{t.hakkimdaBaslik}</Baslik>
          <div className="hakkimda">
            <div className="belir">
              {t.hakkimda.map((p, i) => <p key={i} className="paragraf">{p}</p>)}
              <h4 className="kucuk-baslik">{t.ilgiBaslik}</h4>
              <div className="etiketler">{t.ilgiler.map((x) => <span key={x} className="etiket">{x}</span>)}</div>
            </div>
          </div>
          <h4 className="kucuk-baslik belir">{t.araclarBaslik}</h4>
          <div className="araclar">
            {t.araclar.map((g) => (
              <div key={g.grup} className="kart arac belir">
                <div className="arac-grup">{g.grup}</div>
                <div className="arac-liste">{g.liste.join(" · ")}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 02 PROJELER */}
        <section id="projeler" className="bolum">
          <Baslik no={2}>{t.projelerBaslik}</Baslik>
          <div className="projeler">
            {t.projeler.map((p, i) => (
              <article key={p.id} className="kart proje belir" onClick={() => setAcikProje(p.id)}>
                <div className="proje-no">{String(i + 1).padStart(2, "0")}</div>
                <h3>{p.ad}</h3>
                <div className="alt">{p.alt}</div>
                <p>{p.ozet}</p>
                <div className="etiketler">{p.teknolojiler.slice(0, 4).map((x) => <span key={x} className="etiket kucuk">{x}</span>)}</div>
                <span className="detay-link">{t.detayDugme} →</span>
              </article>
            ))}
          </div>
        </section>

        {/* 03 DENEYİM */}
        <section id="deneyim" className="bolum">
          <Baslik no={3}>{t.deneyimBaslik}</Baslik>
          <ol className="zaman">
            {t.deneyimler.map((d) => (
              <li key={d.yer} className="belir">
                <span className="tarih">{d.tarih}</span>
                <div>
                  <strong>{d.yer}</strong>
                  <div className="alt">{d.rol}</div>
                  {d.aciklama && <p>{d.aciklama}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 04 SERTİFİKALAR */}
        <section id="sertifika" className="bolum">
          <Baslik no={4}>{t.sertifikaBaslik}</Baslik>
          <div className="sertifikalar">
            {t.sertifikalar.map((c) => (
              <div key={c.ad} className="kart sertifika belir">
                <div className="sertifika-kurum">{c.kurum}</div>   {/* veren kurum */}
                <div className="sertifika-ad">{c.ad}</div>         {/* sertifika adı */}
                <div className="sertifika-tarih">{c.tarih}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 ŞU AN */}
        <section id="simdi" className="bolum">
          <Baslik no={5}>{t.simdiBaslik}</Baslik>
          <div className="simdi">
            {t.simdi.map((s) => (
              <div key={s.baslik} className="kart simdi-kart belir">
                <span className="ikon">{s.ikon}</span>
                <h4>{s.baslik}</h4>
                <p>{s.yazi}</p>
              </div>
            ))}
          </div>
          <div className="guncelleme">{t.simdiTarih}</div>
        </section>

        {/* 06 GEZDİKLERİM */}
        <section id="gezi" className="bolum">
          <Baslik no={6}>{t.geziBaslik}</Baslik>
          <div className="gezi">
            {t.gezi.map((g, i) => (
              <figure key={i} className={"gezi-kart belir" + (g.foto ? "" : " bos")}>
                {g.foto ? <img src={g.foto} alt={g.yer} loading="lazy" /> : <div className="gezi-yer" />}  {/* foto yoksa boş kutu */}
                <figcaption>{g.yer}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 07 İLETİŞİM */}
        <section id="iletisim" className="bolum">
          <Baslik no={7}>{t.iletisimBaslik}</Baslik>
          <div className="iletisim">
            <div className="belir">
              <p className="paragraf">{t.iletisimYazi}</p>
              <div className="baglantilar">
                {kisi.github && <a href={kisi.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
                {kisi.linkedin && <a href={kisi.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
                {kisi.eposta && <a href={`mailto:${kisi.eposta}`}>{kisi.eposta}</a>}
              </div>
            </div>
            <Form t={t} />
          </div>
        </section>
      </main>

      <footer className="alt-bilgi">
        © {new Date().getFullYear()} {kisi.ad} · {t.altBilgi}
        <div className="anma">                                    {/* dedemin anısına küçük satır */}
          <span className="anma-cizgi" /> <span className="anma-yazi">{t.anma}</span> <span className="anma-cizgi" />
        </div>
      </footer>

      {acikProje && <ProjeDetay proje={t.projeler.find((p) => p.id === acikProje)} t={t} kapat={() => setAcikProje(null)} />}   {/* detay penceresi */}
    </>
  );
}
