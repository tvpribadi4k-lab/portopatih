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
    "about.title": "Mengenal saya lebih dekat",
    "about.p1": "Perkenalkan, nama saya Fatih Maulana Alfarizi, seorang mahasiswa berusia 21 tahun yang sedang menempuh pendidikan di Universitas Islam Negeri Salatiga. Saya memiliki minat yang besar dalam bidang olahraga, khususnya pencak silat, yang telah memberikan saya berbagai pengalaman dan prestasi di bidang tersebut.",
    "about.p2": "Saya adalah pribadi yang mudah berinteraksi dengan orang lain, terbuka terhadap berbagai hal baru, serta mampu membangun komunikasi yang baik dalam lingkungan yang berbeda. Saya juga memiliki kemampuan untuk beradaptasi dengan cepat terhadap situasi dan lingkungan baru, yang menurut saya menjadi salah satu hal yang membedakan diri saya dari orang lain.",
    "about.p3": "Selain menjalani pendidikan, saya juga memiliki pengalaman bekerja paruh waktu untuk mengisi waktu luang dan menambah pengalaman. Saya aktif dalam kegiatan organisasi sebagai bagian dari proses pengembangan diri, terutama dalam membangun kemampuan berkomunikasi, bekerja sama, dan bertanggung jawab.",
    "about.p4": "Saya terus berusaha mengenali dan mengembangkan kemampuan yang saya miliki. Bagi saya, setiap hari adalah kesempatan untuk belajar, berkembang, dan beradaptasi menjadi pribadi yang lebih baik. Ke depannya, saya ingin terus meningkatkan kemampuan diri serta siap menghadapi berbagai tantangan dan pengalaman baru.",

    "data.eyebrow": "Data Diri",
    "data.title": "Detail identitas",
    "data.name": "Nama Lengkap",
    "data.age": "Tanggal Lahir",
    "data.ageValue": "25 Desember 2005",
    "data.university": "Universitas",
    "data.major": "Jurusan",
    "data.status": "Status",
    "data.statusValue": "Mahasiswa Aktif",
    "data.email": "Email",
    "data.github": "GitHub",
    "data.hobby": "Minat",
    "data.hobbyValue": "Olahraga &amp; Pencak Silat",

    "skills.eyebrow": "Keahlian",
    "skills.title": "keahlian serta pengalaman",
    "skills.hardTitle": "Technical / Hard Skills",
    "skills.softTitle": "Soft Skills",
    "skills.responsibility": "Bertanggung jawab penuh atas setiap tugas dan peran yang dipercayakan.",
    "skills.problemSolving": "Mampu menganalisis masalah dan menemukan solusi secara efektif.",
    "skills.communication": "Membangun komunikasi yang baik dalam berbagai lingkungan sosial.",
    "skills.adaptability": "Cepat beradaptasi terhadap situasi dan lingkungan yang baru.",
    "skills.teamwork": "Terbiasa bekerja sama dalam tim untuk mencapai tujuan bersama.",
    "skills.discipline": "Menjalankan setiap tanggung jawab dengan disiplin dan konsisten.",
    "skills.timeManagement": "Mengelola waktu antara akademik, organisasi, dan kegiatan lain.",

    "projects.eyebrow": "Proyek & Karya",
    "projects.title": "Proyek yang pernah saya kerjakan",
    "projects.githubRepo": "GitHub Repo",
    "projects.emptyTitle": "Belum ada karya yang ditambahkan",
    "projects.emptyDesc": "Bagian ini sengaja dikosongkan. Tambahkan pengalaman kerja, tugas kuliah, atau karya Anda sendiri langsung di index.html dan script.js.",

    "project1.title": "demo app ruang ",
    "project1.desc": "Tulis deskripsi singkat proyek/karya Anda di sini.",
    "project2.title": "Judul Proyek 2",
    "project2.desc": "Tulis deskripsi singkat proyek/karya Anda di sini.",
    "project3.title": "kasmsamaskm",
    "project3.desc": "Tulis deskripsi singkat proyek/karya Anda di sini.",

    "education.eyebrow": "Pendidikan",
    "education.title": "Latar belakang akademik",
    "education.program": "Program Studi Teknologi Informasi",
    "education.desc": "Status: Mahasiswa Aktif — menempuh pendidikan tinggi sambil aktif dalam berbagai kegiatan organisasi dan pengembangan diri.",

    "achievements.eyebrow": "Prestasi, Sertifikasi & Organisasi",
    "achievements.title": "Bukti kontribusi dan pencapaian saya",

    "tag.prestasiAtletik": "Prestasi Atletik",
    "tag.kedisiplinan": "Kedisiplinan",

    "achv1.title": "Juara Kejuaraan Pencak Silat",
    "achv1.desc": "Meraih juara pada kejuaraan pencak silat tingkat kompetisi melalui latihan yang konsisten dan disiplin tinggi, mencerminkan mentalitas kompetitif dalam menghadapi tantangan.",
    "achv1.btn": "Lihat Piagam",

    "tag.coaching": "Coaching",
    "tag.athletics": "Keatletan",
    "tag.sports": "Olahraga",

    "achv2.title": "Pelatih dalam Bidang Keatletan",
    "achv2.desc": "Melatih dan membimbing atlet dalam pengembangan fisik, teknik, serta mental untuk mencapai performa terbaik dalam cabang olahraga keatletan.",
    "achv2.btn": "Lihat Dokumentasi Atlet",

    "achv3.title": "Humas HMPS Teknologi Informasi",
    "achv3.desc": "Mengelola komunikasi publik dan membangun hubungan dengan pihak internal maupun eksternal untuk mendukung publikasi program kerja serta mengoordinasikan informasi kegiatan, guna meningkatkan efektivitas komunikasi organisasi.",
    "achv3.btn": "Dokumentasi Kegiatan",

    "achv4.title": "Pengurus PMII Bidang HKOG",
    "achv4.desc": "Merancang program serta mengorganisasikan dan mengoordinasikan kegiatan bersama tim, sekaligus mendukung pengembangan anggota melalui komunikasi organisasi yang aktif.",
    "achv4.btn": "Dokumentasi Kegiatan",

    "achv.galleryTitle": "Foto Bukti Tambahan",
    "achv.galleryEmpty": "Belum ada foto bukti tambahan untuk kartu ini.",
    "achv.viewDetail": "Lihat Detail",

    "interest.eyebrow": "Minat & Prestasi",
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
    "hero.role": "Information Technology Student | Salatiga State Islamic University",
    "hero.btnAbout": "About Me",
    "hero.btnContact": "Contact Me",
    "hero.btnCV": "Download CV",
    "hero.btnGithub": "View GitHub",

    "about.eyebrow": "About Me",
    "about.title": "Getting to know me",
    "about.p1": "My name is Fatih Maulana Alfarizi, a 21-year-old student currently studying at Salatiga State Islamic University. I have a strong interest in sports, especially pencak silat, which has given me a wide range of experience and achievements in that field.",
    "about.p2": "I'm someone who finds it easy to interact with others, stays open to new things, and can build good communication across different environments. I'm also able to adapt quickly to new situations and surroundings, which I feel sets me apart from others.",
    "about.p3": "Alongside my studies, I've also taken on part-time work to make good use of my free time and gain more experience. I'm active in organizational activities as part of my personal growth, particularly in building my communication, teamwork, and sense of responsibility.",
    "about.p4": "I keep working to understand and develop the abilities I have. To me, every day is a chance to learn, grow, and become a better version of myself. Going forward, I want to keep improving myself and stay ready for new challenges and experiences.",

    "data.eyebrow": "Personal Data",
    "data.title": "Identity details",
    "data.name": "Full Name",
    "data.age": "Date of Birth",
    "data.ageValue": "December 25, 2005",
    "data.university": "University",
    "data.major": "Major",
    "data.status": "Status",
    "data.statusValue": "Active Student",
    "data.email": "Email",
    "data.github": "GitHub",
    "data.hobby": "Interest",
    "data.hobbyValue": "Sports &amp; Pencak Silat",

    "skills.eyebrow": "Skills",
    "skills.title": "skills and experience",
    "skills.hardTitle": "Technical / Hard Skills",
    "skills.softTitle": "Soft Skills",
    "skills.responsibility": "Fully accountable for every task and role entrusted to me.",
    "skills.problemSolving": "Able to analyze problems and find effective solutions.",
    "skills.communication": "Building good communication across different social settings.",
    "skills.adaptability": "Quick to adapt to new situations and environments.",
    "skills.teamwork": "Comfortable working within a team toward a shared goal.",
    "skills.discipline": "Carrying out every responsibility with discipline and consistency.",
    "skills.timeManagement": "Balancing time between academics, organizations, and other activities.",

    "projects.eyebrow": "Projects & Work",
    "projects.title": "Projects I've worked on",
    "projects.githubRepo": "GitHub Repo",
    "projects.emptyTitle": "No projects added yet",
    "projects.emptyDesc": "This section is intentionally left empty. Add your own work experience, coursework, or projects directly in index.html and script.js.",

    "project1.title": "Project 1 Title",
    "project1.desc": "Write a short description of your project here.",
    "project2.title": "Project 2 Title",
    "project2.desc": "Write a short description of your project here.",
    "project3.title": "Project 3 Title",
    "project3.desc": "Write a short description of your project here.",

    "education.eyebrow": "Education",
    "education.title": "Academic background",
    "education.program": "Information Technology Study Program",
    "education.desc": "Status: Active Student — pursuing higher education while staying active in various organizations and personal development activities.",

    "achievements.eyebrow": "Achievements, Certifications & Organizations",
    "achievements.title": "Evidence of my contributions and achievements",

    "tag.prestasiAtletik": "Athletic Achievement",
    "tag.kedisiplinan": "Discipline",

    "achv1.title": "Pencak Silat Championship Winner",
    "achv1.desc": "Won first place at a pencak silat championship through consistent training and strong discipline, reflecting a competitive mindset in facing challenges.",
    "achv1.btn": "View Certificate",

    "tag.coaching": "Coaching",
    "tag.athletics": "Athletics",
    "tag.sports": "Sports",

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
    "achv.viewDetail": "View Details",

    "interest.eyebrow": "Interests & Achievements",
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
