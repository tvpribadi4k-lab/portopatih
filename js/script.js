// =========================================================
// script.js — interaktivitas + sistem ganti bahasa (ID/EN)
// =========================================================

// ---------- Kamus terjemahan ----------
// Tambahkan/ubah teks di sini jika ingin mengubah isi kedua bahasa.
const TRANSLATIONS = {
  id: {
    "nav.home": "Beranda",
    "nav.about": "Tentang",
    "nav.skills": "Keahlian",
    "nav.projects": "Proyek",
    "nav.education": "Pendidikan",
    "nav.achievements": "Prestasi",
    "nav.interest": "Minat",
    "nav.contact": "Kontak",
    "nav.cta": "Hubungi Saya",

    "hero.eyebrow": "Portofolio Pribadi",
    "hero.role": "Mahasiswa Teknologi Informasi | Universitas Islam Negeri Salatiga",
    "hero.btnAbout": "Tentang Saya",
    "hero.btnContact": "Hubungi Saya",
    "hero.btnCV": "Unduh CV",
    "hero.btnGithub": "Lihat GitHub",

    "about.eyebrow": "Tentang Saya",
    "about.title": "Kenali saya lebih dekat",
    "about.p1": "Perkenalkan, nama saya Fatih Maulana Alfarizi, seorang mahasiswa berusia 20 tahun yang sedang menempuh pendidikan di Universitas Islam Negeri Salatiga. Saya memiliki minat yang besar dalam bidang olahraga, khususnya pencak silat, yang telah memberikan saya berbagai pengalaman dan prestasi di bidang tersebut.",
    "about.p2": "Saya adalah pribadi yang mudah berinteraksi dengan orang lain, terbuka terhadap berbagai hal baru, serta mampu membangun komunikasi yang baik dalam lingkungan yang berbeda. Saya juga memiliki kemampuan untuk beradaptasi dengan cepat terhadap situasi dan lingkungan baru, yang menurut saya menjadi salah satu hal yang membedakan diri saya dari orang lain.",
    "about.p3": "Selain menjalani pendidikan, saya juga memiliki pengalaman bekerja paruh waktu untuk mengisi waktu luang dan menambah pengalaman. Saya aktif dalam kegiatan organisasi sebagai bagian dari proses pengembangan diri, terutama dalam membangun kemampuan berkomunikasi, bekerja sama, dan bertanggung jawab.",
    "about.p4": "Saya terus berusaha mengenali dan mengembangkan kemampuan yang saya miliki. Bagi saya, setiap hari adalah kesempatan untuk belajar, berkembang, dan beradaptasi menjadi pribadi yang lebih baik. Ke depannya, saya ingin terus meningkatkan kemampuan diri serta siap menghadapi berbagai tantangan dan pengalaman baru.",

    "data.eyebrow": "Data Diri",
    "data.title": "Detail Identitas",
    "data.name": "Nama Lengkap",
    "data.age": "Tanggal Lahir",
    "data.ageValue": "25 Desember 2005",
    "data.university": "Universitas",
    "data.universityValue": "Universitas Islam Negeri Salatiga",
    "data.major": "Jurusan",
    "data.majorValue": "Teknologi Informasi",
    "data.status": "Status",
    "data.statusValue": "Mahasiswa Aktif",
    "data.email": "Email",
    "data.github": "GitHub",
    "data.hobby": "Hobi",
    "data.hobbyValue": "Olahraga &amp; Pencak Silat",

    "skills.eyebrow": "Keahlian",
    "skills.title": "Keahlian &amp; pengalaman saya",
    "skills.hardTitle": "Keterampilan Teknis (Hard Skills)",
    "skills.softTitle": "Keterampilan Non-Teknis (Soft Skills)",
    "skills.responsibilityTitle": "Tanggung Jawab",
    "skills.problemSolvingTitle": "Pemecahan Masalah",
    "skills.communicationTitle": "Komunikasi &amp; Interpersonal",
    "skills.adaptabilityTitle": "Adaptabilitas",
    "skills.teamworkTitle": "Kerja Sama Tim",
    "skills.disciplineTitle": "Kedisiplinan",
    "skills.timeManagementTitle": "Manajemen Waktu",
    "skills.responsibility": "Bertanggung jawab penuh atas setiap tugas dan peran yang dipercayakan.",
    "skills.problemSolving": "Mampu menganalisis masalah dan menemukan solusi secara efektif.",
    "skills.communication": "Membangun komunikasi yang baik dalam berbagai lingkungan sosial.",
    "skills.adaptability": "Cepat beradaptasi terhadap situasi dan lingkungan yang baru.",
    "skills.teamwork": "Terbiasa bekerja sama dalam tim untuk mencapai tujuan bersama.",
    "skills.discipline": "Menjalankan setiap tanggung jawab dengan disiplin dan konsisten.",
    "skills.timeManagement": "Mengelola waktu antara akademik, organisasi, dan kegiatan lain.",

    "projects.eyebrow": "Proyek &amp; Karya",
    "projects.title": "Proyek yang pernah saya kerjakan",
    "projects.githubRepo": "GitHub Repo",

    "project1.title": "Deteksi Objek &amp; Forensik Digital (YOLOv8 + ELA)",
    "project1.desc": "Sistem visi komputer untuk mendeteksi objek menggunakan YOLOv8, dipadukan dengan analisis forensik gambar Error Level Analysis (ELA) untuk memverifikasi manipulasi foto.",
    "project2.title": "Prediksi Risiko Kesehatan Ibu Hamil",
    "project2.desc": "Aplikasi web Streamlit yang memprediksi risiko kesehatan ibu hamil (rendah, sedang, tinggi) menggunakan algoritma Logistic Regression dan dataset Maternal Health Risk.",
    "project3.title": "StorePahala — Website Fashion",
    "project3.desc": "Website katalog toko fashion yang responsif di semua ukuran layar, dibangun dengan Bootstrap 5 dan tampilan modern profesional.",
    "project4.title": "Deteksi Pencuri Berbasis ESP32 (IoT)",
    "project4.desc": "Sistem keamanan pintu berbasis ESP32 yang menggabungkan sensor pintu, ultrasonik, buzzer, dan servo, dilengkapi notifikasi real-time melalui Telegram dan Blynk.",
    "project5.title": "RuangKampus — Aplikasi Flutter",
    "project5.desc": "Aplikasi mobile Flutter untuk pemesanan ruang kampus dengan antarmuka glassmorphism, autentikasi pengguna, dan penyimpanan data lokal SQLite.",

    "education.eyebrow": "Pendidikan",
    "education.title": "Latar belakang akademik",
    "education.university": "Universitas Islam Negeri Salatiga",
    "education.program": "Program Studi Teknologi Informasi",
    "education.desc": "Status: Mahasiswa Aktif — menempuh pendidikan tinggi sambil aktif dalam berbagai kegiatan organisasi dan pengembangan diri.",

    "achievements.eyebrow": "Prestasi, Sertifikasi &amp; Organisasi",
    "achievements.title": "Bukti Kontribusi dan Pencapaian Saya",

    "tag.pencakSilat": "Pencak Silat",
    "tag.prestasiAtletik": "Prestasi Atletik",
    "tag.kedisiplinan": "Kedisiplinan",
    "tag.coaching": "Coaching",
    "tag.athletics": "Atletik",
    "tag.sports": "Olahraga",
    "tag.hmps": "HMPS",
    "tag.publicRelations": "Public Relations",
    "tag.communication": "Komunikasi",
    "tag.leadership": "Kepemimpinan",
    "tag.pmii": "PMII",
    "tag.hkog": "HKOG",
    "tag.organization": "Organisasi",
    "tag.teamwork": "Kerja Sama",

    "achv1.title": "Juara Pencak Silat",
    "achv1.desc": "Meraih juara pada kejuaraan pencak silat melalui latihan yang konsisten dan disiplin tinggi, mencerminkan mentalitas kompetitif dalam menghadapi tantangan.",
    "achv1.btn": "Lihat Piagam",

    "achv2.title": "Pelatih Cabang Atletik",
    "achv2.desc": "Melatih dan membimbing atlet dalam pengembangan fisik, teknik, serta mental untuk mencapai performa terbaik di cabang olahraga atletik.",
    "achv2.btn": "Lihat Dokumentasi Atletik",

    "achv3.title": "Humas HMPS Teknologi Informasi",
    "achv3.desc": "Mengelola komunikasi publik dan membangun hubungan dengan pihak internal maupun eksternal untuk mendukung publikasi program kerja serta mengoordinasikan informasi kegiatan, guna meningkatkan efektivitas komunikasi organisasi.",
    "achv3.btn": "Dokumentasi Kegiatan",

    "achv4.title": "Pengurus PMII Bidang HKOG",
    "achv4.desc": "Merancang program serta mengorganisasikan dan mengoordinasikan kegiatan bersama tim, sekaligus mendukung pengembangan anggota melalui komunikasi organisasi yang aktif.",
    "achv4.btn": "Dokumentasi Kegiatan",

    "achv.galleryTitle": "Foto Bukti Tambahan",
    "achv.galleryEmpty": "Belum ada foto bukti tambahan untuk kartu ini.",

    "interest.eyebrow": "Minat &amp; Prestasi",
    "interest.title": "Di luar bangku kuliah",
    "interest.p1": "Saya memiliki minat besar dalam bidang olahraga, khususnya <strong>pencak silat</strong>, seni bela diri tradisional yang telah menjadi bagian penting dari perjalanan hidup saya.",
    "interest.p2": "Melalui latihan yang konsisten dan disiplin, saya telah memperoleh berbagai pengalaman dan prestasi sebagai atlet pencak silat — sebuah perjalanan yang mengajarkan saya arti kerja keras, fokus, dan pengendalian diri.",
    "interest.cardTitle": "Pencak Silat",
    "interest.cardDesc": "Pengalaman dan prestasi sebagai atlet pencak silat.",

    "contact.eyebrow": "Kontak",
    "contact.title": "Mari terhubung",
    "contact.desc": "Terbuka untuk diskusi, kolaborasi, maupun sekadar menyapa. Silakan hubungi saya melalui email, WhatsApp, LinkedIn, atau kunjungi profil GitHub saya.",

    "footer.copy": "Fatih Maulana Alfarizi. Dibuat dengan HTML, CSS &amp; JavaScript."
  },

  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.education": "Education",
    "nav.achievements": "Achievements",
    "nav.interest": "Interests",
    "nav.contact": "Contact",
    "nav.cta": "Contact Me",

    "hero.eyebrow": "Personal Portfolio",
    "hero.role": "Information Technology Student | State Islamic University of Salatiga",
    "hero.btnAbout": "About Me",
    "hero.btnContact": "Contact Me",
    "hero.btnCV": "Download CV",
    "hero.btnGithub": "View GitHub",

    "about.eyebrow": "About Me",
    "about.title": "Get to know me better",
    "about.p1": "My name is Fatih Maulana Alfarizi, a 20-year-old student currently studying at the State Islamic University of Salatiga. I have a strong interest in sports, especially pencak silat, which has given me a wide range of experience and achievements in that field.",
    "about.p2": "I'm someone who finds it easy to interact with others, stays open to new things, and can build good communication across different environments. I'm also able to adapt quickly to new situations and surroundings, which I feel sets me apart from others.",
    "about.p3": "Alongside my studies, I've also taken on part-time work to make good use of my free time and gain more experience. I'm active in organizational activities as part of my personal growth, particularly in building my communication, teamwork, and sense of responsibility.",
    "about.p4": "I keep working to understand and develop the abilities I have. To me, every day is a chance to learn, grow, and become a better version of myself. Going forward, I want to keep improving myself and stay ready for new challenges and experiences.",

    "data.eyebrow": "Personal Data",
    "data.title": "Identity Details",
    "data.name": "Full Name",
    "data.age": "Date of Birth",
    "data.ageValue": "December 25, 2005",
    "data.university": "University",
    "data.universityValue": "State Islamic University of Salatiga",
    "data.major": "Major",
    "data.majorValue": "Information Technology",
    "data.status": "Status",
    "data.statusValue": "Active Student",
    "data.email": "Email",
    "data.github": "GitHub",
    "data.hobby": "Hobbies",
    "data.hobbyValue": "Sports &amp; Pencak Silat",

    "skills.eyebrow": "Skills",
    "skills.title": "Skills &amp; experience",
    "skills.hardTitle": "Technical / Hard Skills",
    "skills.softTitle": "Soft Skills",
    "skills.responsibilityTitle": "Responsibility",
    "skills.problemSolvingTitle": "Problem Solving",
    "skills.communicationTitle": "Communication &amp; Interpersonal",
    "skills.adaptabilityTitle": "Adaptability",
    "skills.teamworkTitle": "Teamwork",
    "skills.disciplineTitle": "Discipline",
    "skills.timeManagementTitle": "Time Management",
    "skills.responsibility": "Fully accountable for every task and role entrusted to me.",
    "skills.problemSolving": "Able to analyze problems and find effective solutions.",
    "skills.communication": "Building good communication across different social settings.",
    "skills.adaptability": "Quick to adapt to new situations and environments.",
    "skills.teamwork": "Comfortable working within a team toward a shared goal.",
    "skills.discipline": "Carrying out every responsibility with discipline and consistency.",
    "skills.timeManagement": "Balancing time between academics, organizations, and other activities.",

    "projects.eyebrow": "Projects &amp; Work",
    "projects.title": "Projects I've worked on",
    "projects.githubRepo": "GitHub Repo",

    "project1.title": "Object Detection &amp; Digital Forensics (YOLOv8 + ELA)",
    "project1.desc": "A computer vision system for object detection using YOLOv8, combined with Error Level Analysis (ELA) image forensics to verify photo manipulation.",
    "project2.title": "Maternal Health Risk Prediction",
    "project2.desc": "Streamlit web app that predicts maternal health risk (low, medium, high) using the Logistic Regression algorithm and the Maternal Health Risk dataset.",
    "project3.title": "StorePahala — Fashion Website",
    "project3.desc": "Responsive fashion store catalog website built with Bootstrap 5 and a modern, professional look.",
    "project4.title": "ESP32-Based Intrusion Detection (IoT)",
    "project4.desc": "ESP32-based door security system combining door sensor, ultrasonic sensor, buzzer, and servo, with real-time notifications via Telegram and Blynk.",
    "project5.title": "RuangKampus — Flutter App",
    "project5.desc": "Flutter mobile app for campus room booking with a glassmorphism interface, user authentication, and local SQLite storage.",

    "education.eyebrow": "Education",
    "education.title": "Academic background",
    "education.university": "State Islamic University of Salatiga",
    "education.program": "Information Technology Study Program",
    "education.desc": "Status: Active Student — pursuing higher education while staying active in various organizations and personal development activities.",

    "achievements.eyebrow": "Achievements, Certifications &amp; Organizations",
    "achievements.title": "Evidence of My Contributions and Achievements",

    "tag.pencakSilat": "Pencak Silat",
    "tag.prestasiAtletik": "Athletic Achievement",
    "tag.kedisiplinan": "Discipline",
    "tag.coaching": "Coaching",
    "tag.athletics": "Athletics",
    "tag.sports": "Sports",
    "tag.hmps": "HMPS",
    "tag.publicRelations": "Public Relations",
    "tag.communication": "Communication",
    "tag.leadership": "Leadership",
    "tag.pmii": "PMII",
    "tag.hkog": "HKOG",
    "tag.organization": "Organization",
    "tag.teamwork": "Teamwork",

    "achv1.title": "Pencak Silat Championship Winner",
    "achv1.desc": "Won first place at a pencak silat championship through consistent training and strong discipline, reflecting a competitive mindset in facing challenges.",
    "achv1.btn": "View Certificate",

    "achv2.title": "Athletics Coach",
    "achv2.desc": "Coached and mentored athletes in physical, technical, and mental development to help them reach peak performance in athletics.",
    "achv2.btn": "View Athlete Documentation",

    "achv3.title": "Public Relations Officer, HMPS Information Technology",
    "achv3.desc": "Managed public communication and built relationships with internal and external parties to support the publication of work programs and coordinate activity information, improving the organization's communication effectiveness.",
    "achv3.btn": "Activity Documentation",

    "achv4.title": "PMII Board Member, HKOG Division",
    "achv4.desc": "Designed programs and organized and coordinated activities with the team, while supporting member development through active organizational communication.",
    "achv4.btn": "Activity Documentation",

    "achv.galleryTitle": "Additional Proof Photos",
    "achv.galleryEmpty": "No additional proof photos for this card yet.",

    "interest.eyebrow": "Interests &amp; Achievements",
    "interest.title": "Beyond the classroom",
    "interest.p1": "I have a strong interest in sports, especially <strong>pencak silat</strong>, a traditional martial art that has become an important part of my life journey.",
    "interest.p2": "Through consistent and disciplined training, I've earned a range of experience and achievements as a pencak silat athlete — a journey that has taught me the meaning of hard work, focus, and self-control.",
    "interest.cardTitle": "Pencak Silat",
    "interest.cardDesc": "Experience and achievements as a pencak silat athlete.",

    "contact.eyebrow": "Contact",
    "contact.title": "Let's get in touch",
    "contact.desc": "Open to discussions, collaboration, or just saying hello. Feel free to reach me by email, WhatsApp, LinkedIn, or visit my GitHub profile.",

    "footer.copy": "Fatih Maulana Alfarizi. Built with HTML, CSS &amp; JavaScript."
  }
};

const LANG_STORAGE_KEY = "portfolio-lang";

// Terapkan bahasa ke seluruh elemen ber-atribut data-i18n
function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.id;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Terjemahkan placeholder input/textarea (mis. form Tambah Bukti Kontribusi)
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  document.documentElement.setAttribute("lang", lang);

  // Perbarui tampilan tombol saklar bahasa
  document.querySelectorAll(".lang-switch__option").forEach((opt) => {
    opt.classList.toggle("is-active", opt.getAttribute("data-lang") === lang);
  });

  localStorage.setItem(LANG_STORAGE_KEY, lang);
}

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Bahasa: muat preferensi tersimpan (default: Indonesia) ----------
  const savedLang = localStorage.getItem(LANG_STORAGE_KEY) || "id";
  applyLanguage(savedLang);

  const langSwitch = document.getElementById('langSwitch');
  langSwitch.addEventListener('click', () => {
    const current = localStorage.getItem(LANG_STORAGE_KEY) || "id";
    applyLanguage(current === "id" ? "en" : "id");
  });

  // ---------- Tahun otomatis di footer ----------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Usia otomatis dari Tanggal Lahir (25 Desember 2005) ----------
  const birthDate = new Date("2005-12-25");
  const calculateAge = () => {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const month = today.getMonth() - birthDate.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Update usia di about.p1 setelah bahasa diterapkan
  const age = calculateAge();
  const aboutP1 = document.querySelector('[data-i18n="about.p1"]');
  if (aboutP1) {
    aboutP1.innerHTML = aboutP1.innerHTML
      .replace(/berusia \d{1,2} tahun/, `berusia ${age} tahun`)
      .replace(/a \d{1,2}-year-old/, `a ${age}-year-old`);
  }

  // ---------- Navbar: berubah tampilan saat discroll ----------
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  const onScroll = () => {
    const scrolled = window.scrollY > 30;
    navbar.classList.toggle('is-scrolled', scrolled);
    backToTop.classList.toggle('is-visible', window.scrollY > 480);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Menu mobile (hamburger toggle) ----------
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('is-open');
    navLinks.classList.toggle('is-open');
  });

  // Tutup menu mobile setelah salah satu link diklik
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('is-open');
      navLinks.classList.remove('is-open');
    });
  });

  // ---------- Tombol kembali ke atas ----------
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---------- Animasi muncul saat elemen masuk ke layar ----------
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target); // animasi cukup sekali
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // =========================================================
  // PRESTASI, SERTIFIKASI & ORGANISASI — halaman detail
  // Sampul (cover) dan foto bukti tambahan diisi langsung di
  // index.html, bukan lewat unggah di tampilan web:
  //   - Sampul  -> <img> di dalam .achievement-card__thumb
  //   - Foto bukti tambahan -> atribut data-gallery="a.jpg,b.jpg"
  //     pada elemen <article class="achievement-card">
  // Kode di bawah ini hanya MENAMPILKAN isian tersebut di
  // halaman detail (modal) saat kartu diklik.
  // =========================================================
  const achievementsGrid = document.querySelector(".achievements__grid");

  if (achievementsGrid) {

    // ---------- Halaman detail: sampul + galeri foto bukti ----------
    const achvDetailModal = document.getElementById("achvDetailModal");
    const achvDetailBackdrop = document.getElementById("achvDetailBackdrop");
    const achvDetailClose = document.getElementById("achvDetailClose");
    const achvDetailImage = document.getElementById("achvDetailImage");
    const achvDetailTags = document.getElementById("achvDetailTags");
    const achvDetailTitle = document.getElementById("achvDetailTitle");
    const achvDetailDesc = document.getElementById("achvDetailDesc");
    const achvDetailGallery = document.getElementById("achvDetailGallery");
    const achvDetailGalleryEmpty = document.getElementById("achvDetailGalleryEmpty");

    const achvLightbox = document.getElementById("achvLightbox");
    const achvLightboxBackdrop = document.getElementById("achvLightboxBackdrop");
    const achvLightboxClose = document.getElementById("achvLightboxClose");
    const achvLightboxImage = document.getElementById("achvLightboxImage");

    const openLightbox = (src) => {
      achvLightboxImage.src = src;
      achvLightbox.classList.add("is-open");
      achvLightbox.setAttribute("aria-hidden", "false");
    };
    const closeLightbox = () => {
      achvLightbox.classList.remove("is-open");
      achvLightbox.setAttribute("aria-hidden", "true");
      achvLightboxImage.removeAttribute("src");
    };
    achvLightboxBackdrop.addEventListener("click", closeLightbox);
    achvLightboxClose.addEventListener("click", closeLightbox);

    // Ambil daftar foto bukti tambahan dari atribut data-gallery
    // pada kartunya, mis: data-gallery="assets/a.jpg,assets/b.jpg"
    const getGalleryFor = (cardEl) => {
      const raw = cardEl.dataset.gallery || "";
      return raw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    };

    const renderDetailGallery = (photos) => {
      achvDetailGallery.querySelectorAll(".achv-detail__photo").forEach((el) => el.remove());
      achvDetailGalleryEmpty.hidden = photos.length > 0;

      photos.forEach((photoSrc) => {
        const wrap = document.createElement("div");
        wrap.className = "achv-detail__photo";
        wrap.innerHTML = `<img src="${photoSrc}" alt="">`;
        wrap.querySelector("img").addEventListener("click", () => openLightbox(photoSrc));
        achvDetailGallery.appendChild(wrap);
      });
    };

    const openAchvDetail = (cardEl) => {
      const thumbImg = cardEl.querySelector(".achievement-card__thumb img");
      const titleEl = cardEl.querySelector(".achievement-card__body h3");
      const descEl = cardEl.querySelector(".achievement-card__body > p");
      const tagEls = cardEl.querySelectorAll(".achievement-card__tags .achievement-card__tag");

      achvDetailImage.src = thumbImg ? thumbImg.src : "";
      achvDetailImage.alt = thumbImg ? thumbImg.alt : "";
      achvDetailTitle.textContent = titleEl ? titleEl.textContent : "";
      achvDetailDesc.textContent = descEl ? descEl.textContent : "";
      achvDetailTags.innerHTML = Array.from(tagEls)
        .map((t) => `<span class="achievement-card__tag">${t.textContent}</span>`)
        .join("");

      renderDetailGallery(getGalleryFor(cardEl));

      achvDetailModal.classList.add("is-open");
      achvDetailModal.setAttribute("aria-hidden", "false");
    };

    const closeAchvDetail = () => {
      achvDetailModal.classList.remove("is-open");
      achvDetailModal.setAttribute("aria-hidden", "true");
    };

    achvDetailBackdrop.addEventListener("click", closeAchvDetail);
    achvDetailClose.addEventListener("click", closeAchvDetail);
    achvDetailImage.addEventListener("click", () => {
      if (achvDetailImage.src) openLightbox(achvDetailImage.src);
    });

    // Delegasi klik untuk semua tombol "Lihat Piagam/Sertifikat/Detail"
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".js-view-achv");
      if (!trigger) return;
      e.preventDefault();
      const card = trigger.closest(".achievement-card");
      if (card) openAchvDetail(card);
    });
  }

});
