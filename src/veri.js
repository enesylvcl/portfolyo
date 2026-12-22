// SİTENİN TÜM YAZILARI BURADA. Metin değiştirmek için sadece bu dosyayı düzenle.
// "tr" Türkçe, "en" İngilizce. [DOLDUR] yazan yerleri birlikte dolduracağız.

export const kisi = {                                     // dile göre değişmeyen bilgiler
  ad: "Uğur Enes Yalvaçlı",                               // tam ad
  basHarfler: "UEY",                                       // fotoğraf yoksa gösterilen baş harfler
  foto: "/foto.jpg",                                      // public/foto.jpg koyunca görünür
  cv: "/cv.pdf",                                          // public/cv.pdf koyunca "CV indir" çalışır
  github: "https://github.com/enesylvcl",                 // GitHub profili
  linkedin: "https://www.linkedin.com/in/ugurenesyalvacli", // LinkedIn profili
  eposta: "yalvaclienes@gmail.com",                      // iletişim e-postası
  formAdresi: "",                                         // [DOLDUR] Formspree adresi; boşsa form e-posta uygulamasını açar
};

export const metin = {
  tr: {
    menu: { hakkimda: "Hakkımda", projeler: "Projeler", deneyim: "Deneyim", sertifika: "Sertifikalar", simdi: "Şu an", gezi: "Gezdiklerim", iletisim: "İletişim" },
    rol: "Bilgisayar Mühendisliği Öğrencisi · Backend & Yapay Zekâ",      // isim altındaki satır
    giris: "Java ve Python ile backend ve yapay zekâ projeleri geliştiriyorum. Gerçek bir problemi alıp anlaşılır, çalışan bir çözüme dönüştürmeyi seviyorum.",
    dugmeProje: "Projelerimi gör",
    dugmeCv: "CV indir",
    konum: "İstanbul, Türkiye",

    hakkimdaBaslik: "Hakkımda",
    hakkimda: [                                           // paragraflar
      "İstanbul Kültür Üniversitesi'nde 3. sınıf Bilgisayar Mühendisliği öğrencisiyim. Bir problemi önce anlamayı, sonra ölçülebilir bir çözüm üretmeyi seviyorum.",
      "Yazılıma ilgim çocukken başladı: bilgisayar mühendisi olan annemin kuzenini izler, bilgisayarı kullanışına hayran kalırdım. O günden beri bu mesleği kendime yakıştırdım. Hedefim büyük bir şirkette kendimi kanıtlayıp büyük işlerde yer almak, ardından kendi işimi kurarak aileme ve ülkeme faydalı ürünler geliştirmek.",
    ],
    ilgiBaslik: "Kod dışında",
    ilgiler: ["Gitar", "Seyahat", "Şiir yazmak", "Spor", "Yağmurda araba sürmek"],
    araclarBaslik: "Kullandıklarım",
    araclar: [                                            // gruplu yetenekler
      { grup: "Backend", liste: ["Java", "Spring Boot", "REST", "Kafka", "SQL"] },
      { grup: "Veri & Yapay Zekâ", liste: ["Python", "FastAPI", "scikit-learn", "RAG / LLM"] },
      { grup: "Araçlar", liste: ["Docker", "OpenShift", "Git", "VS Code", "Linux"] },
      { grup: "Diğer diller", liste: ["C", "C++", "JavaScript", "React"] },
    ],

    projelerBaslik: "Projeler",
    detayDugme: "Detaylar",
    kapat: "Kapat",
    detayBasliklar: { problem: "Problem", cozum: "Çözüm", teknik: "Teknik yapı", ogrendim: "Ne öğrendim" },
    projeler: [
      {
        id: "optiswap",
        ad: "OptiSwap",
        alt: "Uçak Kapasite Optimizasyon Sistemi",
        ozet: "Dolu ve boş seferler arasında uçak takası öneren, her kararın hesabını tutan karar destek sistemi.",
        teknolojiler: ["Java 21", "Spring Boot", "Kafka", "Python", "scikit-learn", "Docker"],
        problem: "Bazı seferlere uçağın kapasitesinden fazla bilet satılırken bazı seferler yarı boş kalıyor. Taşan yolcu gelir kaybı demek.",
        cozum: "Sistem talebi tahmin eder, aynı gün kalkan dolu ve boş seferlerin uçaklarını takas etmeyi önerir. Her önerinin maliyet ve gelir hesabını gösterir, rol tabanlı onay hiyerarşisinden geçirir; arıza anında sefere yedek uçak atar.",
        teknik: "Spring Boot backend, Kafka ile canlı bilet ve arıza mesajları, Python FastAPI üzerinde iki makine öğrenmesi modeli (talep ve yolcu geri kazanımı), Docker Compose ile tek komutla kurulum.",
        ogrendim: "[DOLDUR] Bu projede neler öğrendin?",
        gorseller: [],                                    // ör. ["/projeler/optiswap-1.png"]
        link: "",                                         // canlı adres hazır olunca
      },
      {
        id: "uptime",
        ad: "Uptime Monitor API",
        alt: "Web servis izleme sistemi",
        ozet: "Web servislerinin erişilebilirliğini, gecikme süresini ve sağlık durumunu gerçek zamanlı izleyen API ve panel.",
        teknolojiler: ["Python", "FastAPI", "APScheduler", "SQLAlchemy", "SQLite"],
        problem: "Servislerin ne zaman çöktüğünü ya da yavaşladığını ancak biri fark edince öğreniyorduk; sürekli ve otomatik bir takip gerekiyordu.",
        cozum: "Arka planda çalışan bir zamanlayıcı servisleri düzenli aralıklarla sorgular; gecikmeyi (ms) ve HTTP durum kodunu kaydeder. Güvenlik duvarı kaynaklı sahte alarmlar özel User-Agent ve hata yakalama ile engellenir. Canlı metrikler responsive bir panelde izlenir.",
        teknik: "FastAPI yaşam döngüsüne bağlı APScheduler iş parçacığı, SQLAlchemy ORM ve SQLite, Pydantic şema doğrulaması, RESTful uç noktalar ve Swagger UI ile etkileşimli API dokümantasyonu.",
        ogrendim: "[DOLDUR]",
        gorseller: [],
        link: "",
      },
      {
        id: "rag",
        ad: "Local RAG",
        alt: "Microsoft AI Innovators · Staj projesi",
        ozet: "Kurumsal belgeler üzerinde soru-cevap yapan, %100 çevrimdışı çalışan RAG sistemi.",
        teknolojiler: ["Python", "Qwen2.5-Instruct", "ChromaDB", "all-MiniLM-L6-v2"],
        problem: "Bulut tabanlı yapay zekâ araçları kurumsal belgeleri dışarı gönderir; bu KVKK/GDPR açısından risk ve API maliyeti demek.",
        cozum: "Belgeler anlam bütünlüğü korunarak parçalara ayrılır (chunking/overlap), vektörlere çevrilir; soruya en yakın parçalar bulunup yerel dil modeline bağlam olarak verilir. Hiçbir veri cihazdan çıkmaz.",
        teknik: "Qwen2.5-Instruct yerel dil modeli, ChromaDB vektör veritabanı, all-MiniLM-L6-v2 embedding modeliyle anlamsal arama.",
        ogrendim: "[DOLDUR]",
        gorseller: [],
        link: "",
      },
    ],

    deneyimBaslik: "Deneyim",
    deneyimler: [
      { yer: "İstanbul Ticaret Odası (İTO)", rol: "Stajyer · Bilgi Teknolojileri", tarih: "Ağu – Eyl 2026", aciklama: "Kurumsal donanım altyapısı, sistem imajlama ve işletim sistemi dağıtımı, ağ ve servis izleme (Uptime Monitoring), çevre birimleri ve kiosk desteği." },
      { yer: "Microsoft", rol: "Artificial Intelligence Intern · AI Innovators Internship Program", tarih: "Haz – Ağu 2026", aciklama: "Kurumsal veri gizliliği (KVKK/GDPR) odaklı, tamamen çevrimdışı çalışan bir RAG sistemi geliştirdim." },
      { yer: "İKÜ Roverium Kulübü", rol: "Yazılım Mühendisi", tarih: "Eki 2025 – Eki 2026", aciklama: "Mars için rover tasarlayan takımda yazılım tarafında görev aldım. Herkesin görevi ve fikirleri haftalık olarak Notion'da planlanıp takip edildi." },
      { yer: "Social Office", rol: "Bilgi Teknolojileri eğitim programı (uzaktan)", tarih: "Eki – Ara 2025", aciklama: "" },
      { yer: "Turkish Technology", rol: "Stajyer · Flight Support Solutions", tarih: "Kas 2024 – Şub 2025", aciklama: "Java ile geliştirme yapan ekipte veri doğrulama ve düzeltme; Java öğrenimi." },
      { yer: "İstanbul Kültür Üniversitesi", rol: "Bilgisayar Mühendisliği (İngilizce)", tarih: "2023 – 2028", aciklama: "" },
    ],

    simdiBaslik: "Şu an",
    simdiTarih: "Son güncelleme: Aralık 2026",
    simdi: [                                              // şu an neyle uğraştığın
      { ikon: "◆", baslik: "Geliştiriyorum", yazi: "OptiSwap'ı buluta taşıyorum ve bu siteyi yapıyorum." },
      { ikon: "◇", baslik: "Öğreniyorum", yazi: "Huawei ICT Academy Computer Networks Bootcamp ile ağ mimarileri ve protokoller." },
      { ikon: "○", baslik: "Okuyorum / dinliyorum", yazi: "[DOLDUR]" },
    ],

    geziBaslik: "Gezdiklerim",
    gezi: [                                               // fotoğraflar public/gezi/ klasöründe
      { yer: "Tekirdağ · Macar Sokağı", foto: "/gezi/tekirdag-macar-sokagi.jpg" },
      { yer: "Bursa · Saat Kulesi", foto: "/gezi/bursa-saat-kulesi.jpg" },
      { yer: "Konya", foto: "/gezi/konya-stadyum.jpg" },
      { yer: "Saraybosna · Sebil", foto: "/gezi/saraybosna-cesme.jpg" },
      { yer: "Saraybosna", foto: "/gezi/saraybosna-kardan-adam.jpg" },
    ],

    sertifikaBaslik: "Sertifikalar",
    sertifikalar: [
      { ad: "AI Innovators Internship Program", kurum: "Microsoft", tarih: "Ağu 2026" },
      { ad: "Machine Learning Workshop", kurum: "Techcareer.net", tarih: "Nis 2026" },
      { ad: "Vodafone'da Bir Gün: Network", kurum: "Vodafone", tarih: "Mar 2026" },
      { ad: "Yapay Zeka Sertifikası", kurum: "Akbank", tarih: "Oca 2026" },
      { ad: "Siber Güvenliğe Giriş", kurum: "BTK Akademi", tarih: "Oca 2026" },
      { ad: "Siber Güvenlik 101", kurum: "Sabancı Üniversitesi", tarih: "Ağu 2025" },
      { ad: "Yapay Zeka Odaklı Dijital Dönüşüm", kurum: "Sabancı Üniversitesi", tarih: "Mar 2025" },
    ],

    iletisimBaslik: "İletişim",
    iletisimYazi: "Staj, part-time iş ya da bir proje fikri için yazabilirsin.",
    form: { ad: "Adın", eposta: "E-posta adresin", mesaj: "Mesajın", gonder: "Gönder", tamam: "Mesajın iletildi, teşekkürler!", hata: "Gönderilemedi, lütfen tekrar dene." },
    altBilgi: "React ile yapıldı",
    anma: "Rahmetli dedem İsmet Candan'ın güzel hatırasına",   // sayfanın en altındaki anma satırı
  },

  en: {
    menu: { hakkimda: "About", projeler: "Projects", deneyim: "Experience", sertifika: "Certificates", simdi: "Now", gezi: "Travels", iletisim: "Contact" },
    rol: "Computer Engineering Student · Backend & AI",
    giris: "I build backend and AI projects with Java and Python. I enjoy taking a real problem and turning it into a clear, working solution.",
    dugmeProje: "See my projects",
    dugmeCv: "Download CV",
    konum: "Istanbul, Türkiye",

    hakkimdaBaslik: "About",
    hakkimda: [
      "I'm a third-year Computer Engineering student at Istanbul Kültür University. I like to understand a problem first, then build a measurable solution.",
      "My interest in software started as a child: I used to watch my mother's cousin, a computer engineer, and admire the way he used computers. Since then I have seen this profession as my own. My goal is to prove myself at a large company and take part in big projects, then start my own business and build products that benefit my family and my country.",
    ],
    ilgiBaslik: "Beyond code",
    ilgiler: ["Guitar", "Travel", "Writing poetry", "Sports", "Driving in the rain"],
    araclarBaslik: "What I use",
    araclar: [
      { grup: "Backend", liste: ["Java", "Spring Boot", "REST", "Kafka", "SQL"] },
      { grup: "Data & AI", liste: ["Python", "FastAPI", "scikit-learn", "RAG / LLM"] },
      { grup: "Tools", liste: ["Docker", "OpenShift", "Git", "VS Code", "Linux"] },
      { grup: "Other languages", liste: ["C", "C++", "JavaScript", "React"] },
    ],

    projelerBaslik: "Projects",
    detayDugme: "Details",
    kapat: "Close",
    detayBasliklar: { problem: "Problem", cozum: "Solution", teknik: "Architecture", ogrendim: "What I learned" },
    projeler: [
      {
        id: "optiswap",
        ad: "OptiSwap",
        alt: "Aircraft Capacity Optimization System",
        ozet: "A decision support system that proposes aircraft swaps between full and empty flights and keeps a record of every decision.",
        teknolojiler: ["Java 21", "Spring Boot", "Kafka", "Python", "scikit-learn", "Docker"],
        problem: "Some flights sell more tickets than the aircraft can carry while others fly half empty. Spilled passengers mean lost revenue.",
        cozum: "The system forecasts demand and proposes swapping aircraft between full and empty flights departing the same day. It shows the cost and revenue behind each proposal, routes it through a role-based approval hierarchy and assigns spare aircraft when a fault occurs.",
        teknik: "Spring Boot backend, Kafka for live booking and fault messages, two machine learning models on Python FastAPI (demand and passenger recapture), one-command setup with Docker Compose.",
        ogrendim: "[FILL IN]",
        gorseller: [],
        link: "",
      },
      {
        id: "uptime",
        ad: "Uptime Monitor API",
        alt: "Web service monitoring system",
        ozet: "An API and dashboard that track the availability, latency and health of web services in real time.",
        teknolojiler: ["Python", "FastAPI", "APScheduler", "SQLAlchemy", "SQLite"],
        problem: "We only learned that a service was down or slow when someone noticed; continuous, automatic tracking was needed.",
        cozum: "A background scheduler polls services at regular intervals and records latency (ms) and HTTP status codes. A custom User-Agent and error isolation prevent false alarms caused by firewalls. Live metrics are shown on a responsive dashboard.",
        teknik: "APScheduler thread bound to the FastAPI lifespan, SQLAlchemy ORM with SQLite, Pydantic schema validation, RESTful endpoints and interactive API docs with Swagger UI.",
        ogrendim: "[FILL IN]",
        gorseller: [],
        link: "",
      },
      {
        id: "rag",
        ad: "Local RAG",
        alt: "Microsoft AI Innovators · Internship project",
        ozet: "A 100% offline RAG system for question answering over corporate documents.",
        teknolojiler: ["Python", "Qwen2.5-Instruct", "ChromaDB", "all-MiniLM-L6-v2"],
        problem: "Cloud AI tools send corporate documents outside the company, which is a KVKK/GDPR risk and an API cost.",
        cozum: "Documents are split into meaningful chunks (chunking/overlap) and turned into vectors; the chunks closest to a question are passed to a local language model as context. No data leaves the device.",
        teknik: "Qwen2.5-Instruct local language model, ChromaDB vector database, semantic search with the all-MiniLM-L6-v2 embedding model.",
        ogrendim: "[FILL IN]",
        gorseller: [],
        link: "",
      },
    ],

    deneyimBaslik: "Experience",
    deneyimler: [
      { yer: "Istanbul Chamber of Commerce (İTO)", rol: "Intern · Information Technology", tarih: "Aug – Sep 2026", aciklama: "Corporate hardware infrastructure, system imaging and OS deployment, network and service monitoring (uptime monitoring), peripherals and kiosk support." },
      { yer: "Microsoft", rol: "Artificial Intelligence Intern · AI Innovators Internship Program", tarih: "Jun – Aug 2026", aciklama: "Built a fully offline RAG system focused on corporate data privacy (KVKK/GDPR)." },
      { yer: "İKÜ Roverium Club", rol: "Software Engineer", tarih: "Oct 2025 – Oct 2026", aciklama: "Worked on the software side of a team designing a Mars rover. Tasks and ideas were planned and tracked weekly in Notion." },
      { yer: "Social Office", rol: "IT training program (remote)", tarih: "Oct – Dec 2025", aciklama: "" },
      { yer: "Turkish Technology", rol: "Intern · Flight Support Solutions", tarih: "Nov 2024 – Feb 2025", aciklama: "Data validation and correction in a Java development team; learning Java." },
      { yer: "Istanbul Kültür University", rol: "Computer Engineering (English)", tarih: "2023 – 2028", aciklama: "" },
    ],

    simdiBaslik: "Now",
    simdiTarih: "Last updated: December 2026",
    simdi: [
      { ikon: "◆", baslik: "Building", yazi: "Moving OptiSwap to the cloud and building this site." },
      { ikon: "◇", baslik: "Learning", yazi: "Network architectures and protocols in the Huawei ICT Academy Computer Networks Bootcamp." },
      { ikon: "○", baslik: "Reading / listening", yazi: "[FILL IN]" },
    ],

    geziBaslik: "Travels",
    gezi: [                                               // same photos
      { yer: "Tekirdağ · Hungarian Street", foto: "/gezi/tekirdag-macar-sokagi.jpg" },
      { yer: "Bursa · Clock Tower", foto: "/gezi/bursa-saat-kulesi.jpg" },
      { yer: "Konya", foto: "/gezi/konya-stadyum.jpg" },
      { yer: "Sarajevo · Sebilj", foto: "/gezi/saraybosna-cesme.jpg" },
      { yer: "Sarajevo", foto: "/gezi/saraybosna-kardan-adam.jpg" },
    ],

    sertifikaBaslik: "Certificates",
    sertifikalar: [
      { ad: "AI Innovators Internship Program", kurum: "Microsoft", tarih: "Aug 2026" },
      { ad: "Machine Learning Workshop", kurum: "Techcareer.net", tarih: "Apr 2026" },
      { ad: "A Day at Vodafone: Network", kurum: "Vodafone", tarih: "Mar 2026" },
      { ad: "Artificial Intelligence Certificate", kurum: "Akbank", tarih: "Jan 2026" },
      { ad: "Introduction to Cyber Security", kurum: "BTK Akademi", tarih: "Jan 2026" },
      { ad: "Cyber Security 101", kurum: "Sabancı University", tarih: "Aug 2025" },
      { ad: "AI-Driven Digital Transformation", kurum: "Sabancı University", tarih: "Mar 2025" },
    ],

    iletisimBaslik: "Contact",
    iletisimYazi: "Reach out about internships, part-time roles or a project idea.",
    form: { ad: "Your name", eposta: "Your email", mesaj: "Your message", gonder: "Send", tamam: "Message sent, thank you!", hata: "Couldn't send, please try again." },
    altBilgi: "Built with React",
    anma: "In loving memory of my grandfather İsmet Candan",
  },
};
