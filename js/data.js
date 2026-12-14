/* ============ DATA — ganti isi di file ini ============ */
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];

const si = (slug, hex = "ffffff") =>
  slug.startsWith("http") || slug.startsWith("data:")
    ? slug
    : `https://cdn.simpleicons.org/${slug}/${hex}`;

const bladeIcon =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
      <path d="M8.5 4C6.5 4 6 5.2 6 7v2.5C6 10.8 5 11.5 4 12c1 .5 2 1.2 2 2.5V17c0 1.8.5 3 2.5 3" stroke="#FF2D20" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M15.5 4C17.5 4 18 5.2 18 7v2.5c0 1.3 1 2 2 2.5-1 .5-2 1.2-2 2.5V17c0 1.8-.5 3-2.5 3" stroke="#FF2D20" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="12" cy="12" r="1.5" fill="#FF2D20"/>
    </svg>`,
  );

const ssmsIcon =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
      <ellipse cx="10" cy="5.5" rx="6.5" ry="2.5" fill="#CC2927"/>
      <path d="M3.5 5.5v4.5c0 1.38 2.91 2.5 6.5 2.5s6.5-1.12 6.5-2.5V5.5" stroke="#CC2927" stroke-width="1.8" fill="#CC2927" fill-opacity="0.25"/>
      <path d="M3.5 10v4.5c0 1.38 2.91 2.5 6.5 2.5 1.1 0 2.13-.11 3.04-.3" stroke="#CC2927" stroke-width="1.8"/>
      <path d="M3.5 14.5V19c0 1.38 2.91 2.5 6.5 2.5 1.05 0 2.04-.1 2.92-.27" stroke="#CC2927" stroke-width="1.8"/>
      <path d="M20.3 13.7a3.2 3.2 0 0 0-4.1 3.9l-2.6 2.6a1.1 1.1 0 0 0 1.56 1.56l2.6-2.6a3.2 3.2 0 0 0 3.9-4.1l-1.8 1.8-1.36-1.36 1.8-1.8z" fill="#F59E0B"/>
    </svg>`,
  );

const css3Icon =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg";
const pythonIcon =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg";
const vscodeIcon =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg";
const sqlServerIcon =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg";
const csharpIcon =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg";

const profile = {
  name: "Ahmad Al Qaustzar",
  role: "Software Engineering & Full Stack Developer",
  loc: "Muara Enim, Sumatera Selatan, Indonesia",
  email: "ahmad30alqaustzar@gmail.com",
};
const roles = ["Software Engineer", "Full-Stack Developer", "Mobile Developer"];
const socials = [
  ["linkedin", "https://linkedin.com/in/ahmadalqaustzar", "LinkedIn", "0A66C2", "in"],
  ["instagram", "https://instagram.com/ahmad_al_qaustzar30", "Instagram", "E4405F", "ig"],
  ["whatsapp", "https://wa.me/6282289310351", "WhatsApp", "25D366", "wa"],
  [
    "gmail",
    "mailto:ahmad30alqaustzar@gmail.com",
    "ahmad30alqaustzar@gmail.com",
    "EA4335",
    "M",
  ],
];

/* foto: taruh file di assets/img/ ; kalau tidak ada, otomatis pakai placeholder */
const eduImgs = ["assets/img/qaustzar.jpeg", "assets/img/polsri.png"];

/*
  Pengalaman. Field yang berbentuk { id, en } otomatis mengikuti mode bahasa.
  now: true  -> tampil lencana "Sekarang / Present"
  docs:      -> daftar dokumentasi untuk pop-up tombol "Views" (3D Coverflow Carousel)
*/
const jobs = [
  {
    now: true,
    t: "Software Engineer",
    o: "PT Musi Hutan Persada",
    type: { id: "Magang", en: "Internship" },
    d: { id: "Sep 2026 - Sekarang", en: "Sep 2026 - Present" },
    loc: {
      id: "KPO Niru, Rambang Niru, Kab. Muara Enim, Sumatera Selatan · On-site",
      en: "KPO Niru, Rambang Niru, Muara Enim Regency, South Sumatra · On-site",
    },
    l: {
      id: [
        "Mengembangkan front-end dan back-end MHP AMANAH menggunakan Laravel.",
        "Merancang dan mengelola database SQL Server untuk mencatat aset, transaksi " +
          "peminjaman, dan status pengembalian.",
        "Menangani seluruh siklus pengembangan, dari analisis kebutuhan hingga deployment, " +
          "sampai sistem aktif digunakan oleh karyawan.",
        "Mendapat pengalaman langsung di operasional TI, termasuk infrastruktur jaringan, " +
          "manajemen database, dan sistem UPS (power backup).",
      ],
      en: [
        "Developed the front-end and back-end of MHP AMANAH using Laravel.",
        "Designed and managed the SQL Server database to record assets, loan transactions, " +
          "and return status.",
        "Handled the full development cycle, from requirements analysis to deployment, " +
          "until the system was actively used by employees.",
        "Gained hands-on experience in IT operations, including network infrastructure, " +
          "database management, and UPS (power backup) systems.",
      ],
    },
    skills: ["Full-Stack Developer", "Web Development", "IT Operations"],
    docs: [
      {
        img: "assets/img/exp-mhp-1.jpg",
        title: {
          id: "Pengembangan Sistem MHP AMANAH",
          en: "MHP AMANAH System Development",
        },
        sub: {
          id: "Implementasi antarmuka front-end dan back-end manajemen aset IT berbasis Laravel.",
          en: "Front-end and back-end implementation of the Laravel-based IT asset management system.",
        },
        tag: "Full-Stack Developer",
      },
      {
        img: "assets/img/exp-mhp-2.jpg",
        title: {
          id: "Perancangan Database SQL Server",
          en: "SQL Server Database Architecture",
        },
        sub: {
          id: "Pengelolaan struktur tabel aset, log peminjaman, dan riwayat pengembalian perangkat.",
          en: "Managing asset schemas, loan transaction logs, and equipment return records.",
        },
        tag: "SQL Server",
      },
      {
        img: "assets/img/exp-mhp-3.jpg",
        title: {
          id: "Deployment & Sosialisasi Pengguna",
          en: "Production Deployment & User Onboarding",
        },
        sub: {
          id: "Proses rilis sistem ke lingkungan kerja hingga digunakan aktif oleh karyawan.",
          en: "System rollout to production and adoption by company employees.",
        },
        tag: "Web Development",
      },
      {
        img: "assets/img/exp-mhp-4.jpg",
        title: {
          id: "Operasional TI & Pemeliharaan UPS",
          en: "IT Operations & UPS Maintenance",
        },
        sub: {
          id: "Dukungan infrastruktur jaringan kantor, server, dan sistem cadangan daya (UPS).",
          en: "Supporting office network infrastructure, servers, and UPS power backup systems.",
        },
        tag: "IT Operations",
      },
    ],
  },
  {
    t: {
      id: "Petugas Lapangan / Pencacah Data Mobile",
      en: "Field Enumerator / Mobile Data Collector",
    },
    o: "Badan Pusat Statistik",
    type: { id: "Kontrak", en: "Contract" },
    d: { id: "Jun 2026 - Sep 2026 · 4 bulan", en: "Jun 2026 - Sep 2026 · 4 mos" },
    loc: {
      id: "Kabupaten Muara Enim, Sumatera Selatan · On-site",
      en: "Muara Enim Regency, South Sumatra · On-site",
    },
    l: {
      id: [
        "Melaksanakan pengumpulan data lapangan secara menyeluruh menggunakan aplikasi " +
          "mobile resmi BPS (FASIH), mencakup pencatatan dan digitalisasi profil demografi " +
          "dan usaha pada 350+ pra-daftar (pre-list) yang ditugaskan.",
        "Memeriksa silang dan memverifikasi data dasar lapangan untuk memastikan " +
          "integritas, akurasi, dan kelengkapan data sebelum sinkronisasi ke database pusat.",
        "Menerapkan kemampuan interpersonal dan wawancara untuk melibatkan rumah tangga " +
          "dan pelaku usaha lokal, serta menjaga tingkat respons dan kepatuhan yang tinggi.",
        "Mengelola logistik lapangan harian secara mandiri untuk mencapai target padat " +
          "300+ rekaman data dalam tenggat proyek yang ketat.",
      ],
      en: [
        "Executed end-to-end field data collection using BPS's official mobile application " +
          "(FASIH), successfully capturing and digitizing demographic and business profiles " +
          "across 350+ assigned pre-lists.",
        "Cross-checked and verified baseline field data to ensure high data integrity, " +
          "accuracy, and completeness prior to central database synchronization.",
        "Applied strong interpersonal and interviewing skills to engage households and " +
          "local business owners, maintaining high response and compliance rates.",
        "Managed daily field logistics independently to achieve a high-density target of " +
          "300+ records within strict project deadlines.",
      ],
    },
    skills: ["Data Entry", "Data Collection"],
    docs: [
      {
        img: "assets/img/exp-bps-1.jpg",
        title: {
          id: "Pencacahan Data via Aplikasi FASIH",
          en: "Mobile Data Enumeration via FASIH",
        },
        sub: {
          id: "Digitalisasi profil demografi dan usaha pada 350+ pre-list di Kabupaten Muara Enim.",
          en: "Digitizing demographic and business profiles across 350+ pre-lists in Muara Enim.",
        },
        tag: "Data Collection",
      },
      {
        img: "assets/img/exp-bps-2.jpg",
        title: {
          id: "Wawancara Rumah Tangga & Pelaku Usaha",
          en: "Household & Business Owner Interviews",
        },
        sub: {
          id: "Pendataan langsung di lapangan untuk menjaga akurasi dan tingkat respons responden.",
          en: "On-site field interviews ensuring high response rates and data completeness.",
        },
        tag: "Field Survey",
      },
      {
        img: "assets/img/exp-bps-3.jpg",
        title: {
          id: "Verifikasi & Validasi Data Lapangan",
          en: "Field Data Verification & Validation",
        },
        sub: {
          id: "Pemeriksaan silang konsistensi isian sebelum sinkronisasi ke server pusat BPS.",
          en: "Cross-checking entry consistency prior to central BPS database synchronization.",
        },
        tag: "Data Entry",
      },
      {
        img: "assets/img/exp-bps-4.jpg",
        title: {
          id: "Pencapaian Target 300+ Rekaman Data",
          en: "300+ Records Target Completion",
        },
        sub: {
          id: "Pengelolaan rute dan jadwal survei harian secara mandiri sesuai tenggat proyek.",
          en: "Independent daily route and survey schedule management within project deadlines.",
        },
        tag: "Field Logistics",
      },
    ],
  },
  {
    t: "Software Engineer",
    o: "PT Bukit Asam (Persero) Tbk",
    type: { id: "Magang", en: "Internship" },
    d: { id: "Jan 2026 - Jun 2026 · 6 bulan", en: "Jan 2026 - Jun 2026 · 6 mos" },
    loc: {
      id: "Kecamatan Lawang Kidul, Sumatera Selatan · On-site",
      en: "Kecamatan Lawang Kidul, South Sumatra · On-site",
    },
    l: {
      id: [
        "Berkontribusi mengembangkan sistem berbasis web untuk pencatatan dan pemantauan " +
          "pemeliharaan data center.",
        "Mendukung implementasi sistem hingga aktif digunakan oleh Departemen Operasi TI.",
        "Melakukan crimping kabel LAN dan terminasi kabel serat optik.",
        "Mendapat bimbingan langsung tentang infrastruktur jaringan TI dan sistem yang " +
          "digunakan di seluruh perusahaan.",
      ],
      en: [
        "Contributed to developing a web-based system for recording and monitoring data " +
          "center maintenance.",
        "Supported the system's implementation until it was actively used by the IT " +
          "Operations Department.",
        "Crimped LAN cables and terminated fiber optic cables.",
        "Received hands-on guidance on the IT network infrastructure and systems used " +
          "across the company.",
      ],
    },
    skills: ["Web Development", "Network Infrastructure"],
    docs: [
      {
        img: "assets/img/exp-ptba-1.jpg",
        title: {
          id: "Pengembangan Web IMS Data Center",
          en: "Data Center IMS Web Development",
        },
        sub: {
          id: "Pembangunan fitur pencatatan dan pemantauan pemeliharaan fasilitas data center & UPS.",
          en: "Building web modules for logging and monitoring data center and UPS maintenance.",
        },
        tag: "Web Development",
      },
      {
        img: "assets/img/exp-ptba-2.jpg",
        title: {
          id: "Implementasi di Departemen Operasi TI",
          en: "Deployment at IT Operations Department",
        },
        sub: {
          id: "Uji coba dan pendampingan penggunaan sistem oleh tim operasional TI.",
          en: "System testing and operational handover with the IT Operations team.",
        },
        tag: "IT Operations",
      },
      {
        img: "assets/img/exp-ptba-3.jpg",
        title: {
          id: "Crimping LAN & Terminasi Fiber Optik",
          en: "LAN Crimping & Fiber Optic Termination",
        },
        sub: {
          id: "Praktik langsung instalasi dan terminasi kabel jaringan untuk konektivitas perangkat.",
          en: "Hands-on network cabling installation and fiber optic termination.",
        },
        tag: "Network Infrastructure",
      },
      {
        img: "assets/img/exp-ptba-4.jpg",
        title: {
          id: "Observasi Infrastruktur Jaringan Perusahaan",
          en: "Enterprise Network Infrastructure Mentoring",
        },
        sub: {
          id: "Bimbingan teknis topologi jaringan dan perangkat server di PT Bukit Asam Tbk.",
          en: "Technical mentoring on enterprise network topology and server facilities.",
        },
        tag: "Data Center",
      },
    ],
  },
];

/* [nama, kategori, keterangan, warna glow, slug/url logo resmi, warna ikon] */
const stack = [
  // FRONTEND
  ["HTML5", "Frontend", "3 sertifikat", "#e34f26", "html5", "E34F26"],
  ["CSS3", "Frontend", "2 sertifikat", "#1572b6", css3Icon, ""],
  ["JavaScript", "Frontend", "7 sertifikat", "#f7df1e", "javascript", "F7DF1E"],
  ["Bootstrap", "Frontend", "Stack Aktif", "#7952b3", "bootstrap", "7952B3"],
  ["Blade", "Frontend", "Stack Aktif", "#ff2d20", bladeIcon, ""],

  // BACKEND
  ["PHP", "Backend", "1 sertifikat", "#777bb4", "php", "777BB4"],
  ["Laravel", "Backend", "3 proyek dan 1 sertifikat", "#ff2d20", "laravel", "FF2D20"],
  ["Python", "Backend", "Stack Aktif", "#3776ab", pythonIcon, ""],
  ["Apache", "Backend", "Stack Aktif", "#d22128", "apache", "D22128"],

  // MOBILE
  ["Flutter", "Mobile", "3 proyek", "#02569b", "flutter", "42A5F5"],
  ["Dart", "Mobile", "Stack Aktif", "#0175c2", "dart", "0175C2"],
  ["Swift", "Mobile", "Stack Aktif", "#f05138", "swift", "F05138"],
  ["C++", "Mobile", "Stack Aktif", "#00599c", "cplusplus", "00599C"],

  // DATABASE
  ["SQL Server", "Database", "Stack Aktif", "#cc2927", sqlServerIcon, ""],
  ["MySQL", "Database", "2 proyek dan 6 sertifikat", "#4479a1", "mysql", "4479A1"],
  ["MariaDB", "Database", "Stack Aktif", "#c0765a", "mariadb", "C0765A"],

  // DEVOPS & TOOLS
  ["Git & GitLab", "DevOps & Tools", "Stack Aktif", "#fc6d26", "gitlab", "FC6D26"],
  ["GitHub", "DevOps & Tools", "1 sertifikat", "#bbbbbb", "github", "ffffff"],
  ["Vercel", "DevOps & Tools", "2 proyek", "#cccccc", "vercel", "ffffff"],
  ["Netlify", "DevOps & Tools", "1 proyek", "#00c7b7", "netlify", "00C7B7"],
  ["CMake", "DevOps & Tools", "Stack Aktif", "#064f8c", "cmake", "064F8C"],
  ["SSMS", "DevOps & Tools", "Stack Aktif", "#cc2927", ssmsIcon, ""],
  ["phpMyAdmin", "DevOps & Tools", "Stack Aktif", "#6c78af", "phpmyadmin", "6C78AF"],
  ["VS Code", "DevOps & Tools", "Stack Aktif", "#007acc", vscodeIcon, ""],
  ["XAMPP", "DevOps & Tools", "Stack Aktif", "#fb7a24", "xampp", "FB7A24"],

  // GAME DEV
  ["Unity", "Game Dev", "Stack Aktif", "#cccccc", "unity", "ffffff"],
  ["C#", "Game Dev", "Stack Aktif", "#512bd4", csharpIcon, ""],
];

const tc = [
  "Semua",
  "Frontend",
  "Backend",
  "Mobile",
  "Database",
  "DevOps & Tools",
  "Game Dev",
];

const flow = [
  [
    "Analisis",
    "◎",
    "1 - Kebutuhan & Struktur",
    "Mengumpulkan kebutuhan proyek, menentukan fitur utama, alur pengguna, " +
      "serta struktur data sejak awal.",
  ],
  [
    "Desain",
    "◈",
    "2 - Eksplorasi & Desain",
    "Mengkaji referensi visual, menyusun beberapa alternatif tata letak, dan " +
      "mematangkan konsep antarmuka sebelum pengembangan.",
  ],
  [
    "Pengembangan",
    "▣",
    "3 - Implementasi & Uji",
    "Membangun sistem frontend dan backend, mengintegrasikan API, serta " +
      "menguji berbagai skenario penggunaan.",
  ],
  [
    "Serah Terima",
    "➚",
    "4 - Rilis & Dukungan",
    "Melakukan deployment ke produksi, mengoptimalkan performa, serta " +
      "memberikan dokumentasi dan dukungan pasca-rilis.",
  ],
];

/*
  PROYEK:
  - imgs: [Slide 1 (Foto), Slide 2 (Tangkapan layar web/aplikasi)]
  - link: Isi URL live web untuk memunculkan tombol "Kunjungi Web / Live Web ↗".
          Kosongkan ("") jika web bersifat internal/private (akan muncul badge "Private / Internal").
  - gh:   Isi URL repository GitHub jika publik (opsional).
*/
const proj = [
  {
    n: "Personal Web Portfolio",
    cat: "Frontend",
    d: {
      id: "Website portofolio pribadi interaktif dengan dukungan dwibahasa (ID/EN), mode gelap & terang, animasi dinamis, serta galeri proyek dan sertifikasi yang dikelola secara modular.",
      en: "Interactive personal portfolio website featuring bilingual support (ID/EN), dark & light themes, smooth scroll animations, and modular project & certification showcases.",
    },
    tech: ["html5", css3Icon, "javascript", "vercel"],
    gh: "",
    link: "https://ahmadalqaustzar.vercel.app",
    imgs: ["assets/img/projects/portfolio.png", "assets/img/portfolio-ss.png"],
    c: ["#14171c", "#2a313d"],
    dark: 1,
  },
  {
    n: "MHP AMANAH Website",
    cat: "Full-stack Web App",
    d: {
      id: "Aplikasi Manajemen Aset IT Nyaman Akuntabel Handal berbasis web untuk PT Musi Hutan Persada. Menggantikan pencatatan manual dengan alur peminjaman, pengembalian, dan pemantauan aset IT yang terstruktur serta transparan.",
      en: "Web-based IT Asset Management System for PT Musi Hutan Persada, replacing manual paper-based records with a structured and transparent workflow for IT asset borrowing, return, and monitoring.",
    },
    tech: ["laravel", "php", "bootstrap", "javascript", "html", "api", "sqlServerIcon"],
    gh: "",
    link: "",
    imgs: ["assets/img/projects/web_amanah.png", "assets/img/projects/mhp_one.png"],
    c: ["#0b3d2e", "#1f8a5f"],
    dark: 1,
  },
  {
    n: "MHP AMANAH Mobile",
    cat: "Mobile App",
    d: {
      id: "Aplikasi mobile lintas platform untuk peminjaman, pengembalian, dan pemantauan aset IT secara real-time di PT Musi Hutan Persada, terintegrasi langsung melalui REST API dengan sistem web Laravel MHP AMANAH.",
      en: "Cross-platform mobile application for real-time IT asset borrowing, return, and tracking at PT Musi Hutan Persada, seamlessly connected via REST API to the MHP AMANAH Laravel web system.",
    },
    tech: ["flutter", "dart", "api", "c++", "cmake", "html5", "swift"],
    gh: "",
    link: "",
    imgs: ["assets/img/projects/amanah_mobile.png", "assets/img/projects/mobile.mp4"],
    c: ["#eef3fb", "#d6e2f5"],
  },
  {
    n: "IMS BA - IT Maintenance System Bukit Asam",
    cat: "Full-stack Web App",
    d: {
      id: "Sistem informasi pemeliharaan data center berbasis web di PT Bukit Asam Tbk untuk mencatat, memantau, dan mengelola perawatan fasilitas data center serta UPS secara digital.",
      en: "Web-based data center maintenance information system at PT Bukit Asam Tbk for digitally recording and managing maintenance of data center facilities and UPS systems.",
    },
    tech: ["php", "mysql", "bootstrap", "javascript"],
    gh: "",
    link: "",
    imgs: ["assets/img/projects/ims1.jpeg", "assets/img/projects/ims2.jpeg"],
    c: ["#f4f6f9", "#e1e7ef"],
  },
  {
    n: "AC Construction - Augmented Reality K3",
    cat: "Interactive",
    d: {
      id: "Media pembelajaran Android berbasis Augmented Reality (AR) yang menampilkan peralatan Keselamatan dan Kesehatan Kerja (K3) sebagai objek 3D interaktif lengkap dengan informasi penggunaan alat.",
      en: "Android Augmented Reality (AR) learning media displaying occupational safety (K3) equipment as interactive 3D objects for visual learning, complete with custom AR markers and equipment details.",
    },
    tech: ["unity", csharpIcon, "android"],
    gh: "",
    link: "",
    imgs: ["assets/img/projects/ac.png", "assets/img/projects/ampera.png"],
    c: ["#f7f1de", "#e7d8b1"],
  },
  {
    n: "Koboy Run",
    cat: "Interactive",
    d: {
      id: "Game 2D endless runner bertema petualangan koboi di gurun yang dikembangkan menggunakan Unity dan C#, dilengkapi mekanik rintangan dinamis, pengaturan audio, panduan bermain, serta kontrol yang responsif.",
      en: "A desert-themed 2D cowboy endless runner game built with Unity and C#, featuring dynamic obstacle mechanics, audio controls, gameplay instructions, and responsive touch/keyboard input.",
    },
    tech: ["unity", csharpIcon, "android"],
    gh: "",
    link: "",
    imgs: ["assets/img/projects/koboy.png", "assets/img/projects/ampera.png"],
    c: ["#a8d8ff", "#e8b968"],
  },
  {
    n: "Amperapreneur",
    cat: "Interactive",
    d: {
      id: "Aplikasi edukasi interaktif bertema kewirausahaan dan kearifan lokal Palembang (Jembatan Ampera) dengan fitur Katalog produk, Kuis interaktif, dan materi pembelajaran multimedia.",
      en: "An interactive educational application themed around entrepreneurship and Palembang's local heritage (Ampera Bridge), featuring a product catalog, interactive quiz, and multimedia learning modules.",
    },
    tech: ["unity", csharpIcon, "android"],
    gh: "",
    link: "",
    imgs: ["assets/img/projects/ampera.png", "assets/img/projects/ampera.png"],
    c: ["#3b82f6", "#d97706"],
  },
];

const pcats = [
  "All",
  "Frontend",
  "Full-stack Web App",
  "Mobile App",
  "Interactive",
];

/*
  SERTIFIKAT, MAGANG, BEASISWA, NON-IT & LIPUTAN MEDIA:
  - Path gambar disesuaikan 100% dengan isi folder sertifikasi/SMA/ dan sertifikasi/Kuliah/
  - Untuk kategori "Media Coverage", tombol bawah otomatis menampilkan ikon panah + "Baca Berita"
*/
const certs = [
  // INTERNSHIP
  {
    id: "",
    t: "Software Engineering Internship Certificate - IT Division",
    by: "PT Musi Hutan Persada",
    cat: "Internship",
    tags: ["Laravel", "Flutter", "SQL Server"],
    date: "Sep 2026 - Jan 2027",
    v: "",
    pdf: "assets/img/interns/mhp.jpg",
    img: "assets/img/interns/mhp.jpg",
    c: "#e8f3ee",
  },
  {
    id: "",
    t: "Information Technology Internship Certificate (Grade A)",
    by: "PT Bukit Asam Tbk",
    cat: "Internship",
    tags: ["Native PHP", "IT Operations", "Networking"],
    date: "Jan 2026 - Jun 2026",
    v: "",
    pdf: "assets/img/interns/ptba2.jpg",
    img: "assets/img/interns/ptba2.jpg",
    c: "#eef3fb",
  },

  // SCHOLARSHIP
  {
    id: "",
    t: "Badan Pengelola Keuangan Haji Scholarship Awardee (Beasiswa BPKH RI)",
    by: "Badan Pengelola Keuangan Haji Republik Indonesia",
    cat: "Scholarship",
    tags: ["Scholarship", "Academic Achievement"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/bankindonesia.jpg",
    img: "assets/img/sertifikasi/Kuliah/bankindonesia.jpg",
    c: "#eef3fb",
  },
  {
    id: "",
    t: "Academic Achievement Scholarship Awardee – PT Tanjungenim Lestari Pulp and Paper",
    by: "PT Tanjungenim Lestari Pulp and Paper",
    cat: "Scholarship",
    tags: ["Scholarship", "Academic Achievement"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/tel.jpeg",
    img: "assets/img/sertifikasi/SMA/tel.jpeg",
    c: "#f2f5f0",
  },
  {
    id: "",
    t: "Academic Achievement Scholarship Awardee – PT Tanjungenim Lestari Pulp and Paper",
    by: "PT Tanjungenim Lestari Pulp and Paper",
    cat: "Scholarship",
    tags: ["Scholarship", "Academic Achievement"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/tel.jpg",
    img: "assets/img/sertifikasi/Kuliah/tel.jpg",
    c: "#e8f3ee",
  },

  // BIDANG IT (SERTIFIKASI DICODING)
  {
    id: "",
    t: "Engineering Software Developers",
    by: "Dicoding Indonesia",
    cat: "Software Engineering",
    tags: ["Software Engineering", "System Design"],
    date: "2026",
    v: "#",
    pdf: "assets/img/sertifikasi/software.jpg",
    img: "assets/img/sertifikasi/software.jpg",
    c: "#f2f2f0",
  },
  {
    id: "",
    t: "AI Engineer",
    by: "Dicoding Indonesia",
    cat: "Ai",
    tags: ["Artificial Intelligence", "Machine Learning"],
    date: "2026",
    v: "#",
    pdf: "assets/img/sertifikasi/ai.jpg",
    img: "assets/img/sertifikasi/ai.jpg",
    c: "#f2f2f0",
  },
  {
    id: "",
    t: "Python Programming",
    by: "Dicoding Indonesia",
    cat: "Programming",
    tags: ["Python", "Programming"],
    date: "2026",
    v: "#",
    pdf: "assets/img/sertifikasi/python.jpg",
    img: "assets/img/sertifikasi/python.jpg",
    c: "#f2f2f0",
  },

  // NON-IT — PRESTASI & SERTIFIKAT KULIAH (21 FILE)
  {
    id: "",
    t: "3rd Place - National IT Essay Competition",
    by: "SCSI UIN Raden Fatah Palembang",
    cat: "Non-IT",
    tags: ["Information Technology", "Essay"],
    date: "National",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/esai3.jpg",
    img: "assets/img/sertifikasi/Kuliah/esai3.jpg",
    c: "#f7f1de",
  },
  {
    id: "",
    t: "2nd Place - National Photography Competition",
    by: "Tarumanagara University",
    cat: "Non-IT",
    tags: ["Photography", "Visual Arts"],
    date: "National",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/untar.png",
    img: "assets/img/sertifikasi/Kuliah/untar.png",
    c: "#f4f8fc",
  },
  {
    id: "",
    t: "1st Place - Provincial Short Video Competition",
    by: "Provincial Level Competition",
    cat: "Non-IT",
    tags: ["Videography", "Storytelling"],
    date: "Provincial",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/video.jpg",
    img: "assets/img/sertifikasi/Kuliah/video.jpg",
    c: "#f8f6ef",
  },
  {
    id: "",
    t: "2nd Place - National Essay Competition",
    by: "Faculty of Agriculture, Muhammadiyah University of Palembang",
    cat: "Non-IT",
    tags: ["Scientific Writing", "Critical Thinking"],
    date: "National",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/esai2.jpg",
    img: "assets/img/sertifikasi/Kuliah/esai2.jpg",
    c: "#f2f5f0",
  },
  {
    id: "",
    t: "3rd Runner-Up (Harapan 3) - Reading Ambassador (Duta Baca) Muara Enim",
    by: "Muara Enim Regency Library & Archives Office",
    cat: "Non-IT",
    tags: ["Literacy", "Ambassador", "Regional"],
    date: "2025",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/baca.jpg",
    img: "assets/img/sertifikasi/Kuliah/baca.jpg",
    c: "#f7f1de",
  },
  {
    id: "",
    t: "Finalist - Reading Ambassador (Duta Baca) Selection",
    by: "Muara Enim Regency Library & Archives Office",
    cat: "Non-IT",
    tags: ["Literacy", "Ambassador"],
    date: "2025",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/baca1.jpg",
    img: "assets/img/sertifikasi/Kuliah/baca1.jpg",
    c: "#eef3fb",
  },
  {
    id: "",
    t: "Charter of Appreciation - Duta Baca & Library Documentation",
    by: "Muara Enim Regency Government",
    cat: "Non-IT",
    tags: ["Literacy", "Public Speaking"],
    date: "2025",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/baca2.jpeg",
    img: "assets/img/sertifikasi/Kuliah/baca2.jpeg",
    c: "#f8f6ef",
  },
  {
    id: "",
    t: "Certificate of Achievement - Ethics Ambassador (Duta Etika)",
    by: "Politeknik Negeri Sriwijaya",
    cat: "Non-IT",
    tags: ["Ambassador", "Leadership"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/etika.jpg",
    img: "assets/img/sertifikasi/Kuliah/etika.jpg",
    c: "#f2f2f0",
  },
  {
    id: "",
    t: "Best Writer Award - National Writing Competition",
    by: "CV. SimpelPublisher",
    cat: "Non-IT",
    tags: ["Creative Writing", "Literature"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/penulis.jpg",
    img: "assets/img/sertifikasi/Kuliah/penulis.jpg",
    c: "#eef3fb",
  },
  {
    id: "",
    t: "Participant Charter - Outstanding Youth Selection (Pemuda Berprestasi)",
    by: "Youth and Sports Office of Muara Enim Regency",
    cat: "Non-IT",
    tags: ["Youth Leadership", "Regional"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/prestasi.jpg",
    img: "assets/img/sertifikasi/Kuliah/prestasi.jpg",
    c: "#f2f5f0",
  },
  {
    id: "",
    t: "International Participant - Essay IT Writing Competition",
    by: "International Student Writing Event",
    cat: "Non-IT",
    tags: ["Essay", "Scientific Writing", "International"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/inter.jpg",
    img: "assets/img/sertifikasi/Kuliah/inter.jpg",
    c: "#f5ecf7",
  },
  {
    id: "",
    t: "Seminar Build Realization to Educate (Manajemen Informatika)",
    by: "Politeknik Negeri Sriwijaya",
    cat: "Non-IT",
    tags: ["Academic", "Seminar"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/mi.jpg",
    img: "assets/img/sertifikasi/Kuliah/mi.jpg",
    c: "#f4f8fc",
  },
  {
    id: "",
    t: "Festival Multimedia dan Komputer (VALTER)",
    by: "Politeknik Negeri Sriwijaya",
    cat: "Non-IT",
    tags: ["Organization", "Multimedia"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/valter.png",
    img: "assets/img/sertifikasi/Kuliah/valter.png",
    c: "#e8f3ee",
  },
  {
    id: "",
    t: "Participant - Creative Media Competition (HMPP Unsri)",
    by: "HMPD Unsri",
    cat: "Non-IT",
    tags: ["Creative Media", "Design"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/media.png",
    img: "assets/img/sertifikasi/Kuliah/media.png",
    c: "#f4f8fc",
  },
  {
    id: "",
    t: "Certificate of Participation - English Festival & Competition (EFE)",
    by: "Politeknik Negeri Sriwijaya",
    cat: "Non-IT",
    tags: ["English", "Competition"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/efe.jpg",
    img: "assets/img/sertifikasi/Kuliah/efe.jpg",
    c: "#f7f1de",
  },
  {
    id: "",
    t: "Certificate of Participation - Creative Economy (Ekraf) Event",
    by: "Politeknik Negeri Sriwijaya",
    cat: "Non-IT",
    tags: ["Creative Economy", "Entrepreneurship"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/ekraf.png",
    img: "assets/img/sertifikasi/Kuliah/ekraf.png",
    c: "#e8f3ee",
  },
  {
    id: "",
    t: "Participant - Short Film & Cinematography Competition",
    by: "Student Film Festival",
    cat: "Non-IT",
    tags: ["Cinematography", "Short Film"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/film.jpg",
    img: "assets/img/sertifikasi/Kuliah/film.jpg",
    c: "#f8f6ef",
  },
  {
    id: "",
    t: "Certificate of Participation - Polsri Green & Academic Event (PGA)",
    by: "Politeknik Negeri Sriwijaya",
    cat: "Non-IT",
    tags: ["Campus Activity", "Leadership"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/pga.jpg",
    img: "assets/img/sertifikasi/Kuliah/pga.jpg",
    c: "#f2f5f0",
  },
  {
    id: "",
    t: "Participant - National Poster Design Competition",
    by: "National Student Competition",
    cat: "Non-IT",
    tags: ["Poster Design", "Visual Arts"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/poster.png",
    img: "assets/img/sertifikasi/Kuliah/poster.png",
    c: "#f5ecf7",
  },
  {
    id: "",
    t: "National Participant - Universitas Negeri Makassar (UNM) Competition",
    by: "Universitas Negeri Makassar",
    cat: "Non-IT",
    tags: ["National", "Competition"],
    date: "Kuliah",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/unm.jpg",
    img: "assets/img/sertifikasi/Kuliah/unm.jpg",
    c: "#eef3fb",
  },
  {
    id: "",
    t: "Certificate of Participation - Student Activity & Achievement 2025",
    by: "Politeknik Negeri Sriwijaya",
    cat: "Non-IT",
    tags: ["Campus Activity", "Achievement"],
    date: "2025",
    v: "",
    pdf: "assets/img/sertifikasi/Kuliah/WhatsApp Image 2025-08-07 at 22.13.02_ef51d83d.jpg",
    img: "assets/img/sertifikasi/Kuliah/WhatsApp Image 2025-08-07 at 22.13.02_ef51d83d.jpg",
    c: "#f2f2f0",
  },

  // NON-IT — PRESTASI & SERTIFIKAT SMA (14 FILE)
  {
    id: "",
    t: "2nd Place - National Multimedia Competition",
    by: "GTK Ministry of Religious Affairs",
    cat: "Non-IT",
    tags: ["Multimedia", "Visual Design"],
    date: "National",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/multimedia.jpg",
    img: "assets/img/sertifikasi/SMA/multimedia.jpg",
    c: "#f5ecf7",
  },
  {
    id: "",
    t: "Top 6 National Finalist - Madrasah Young Researchers Supercamp (MYRES)",
    by: "Ministry of Religious Affairs of the Republic of Indonesia",
    cat: "Non-IT",
    tags: ["Research", "Social & Humanities", "National"],
    date: "2022",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/myres.jpg",
    img: "assets/img/sertifikasi/SMA/myres.jpg",
    c: "#e8f3ee",
  },
  {
    id: "",
    t: "2nd Place - Provincial Vlog Competition (HUT SMAN 4 Lahat)",
    by: "SMA Unggul Negeri 4 Lahat",
    cat: "Non-IT",
    tags: ["Videography", "Provincial"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/vlog.jpg",
    img: "assets/img/sertifikasi/SMA/vlog.jpg",
    c: "#f2f5f0",
  },
  {
    id: "",
    t: "Certificate of Achievement - Student Vlog Competition",
    by: "Regional Student Competition",
    cat: "Non-IT",
    tags: ["Videography", "Vlog"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/lomba vlog_page-0001.jpg",
    img: "assets/img/sertifikasi/SMA/lomba vlog_page-0001.jpg",
    c: "#f8f6ef",
  },
  {
    id: "",
    t: "Favorite Winner - Photography Competition",
    by: "Universitas Islam Indonesia (UII)",
    cat: "Non-IT",
    tags: ["Photography", "Visual Arts"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/uii.jpg",
    img: "assets/img/sertifikasi/SMA/uii.jpg",
    c: "#f4f8fc",
  },
  {
    id: "",
    t: "Finalist - Putra Putri Pelajar Muslim Ambassador Selection",
    by: "Student Ambassador Committee",
    cat: "Non-IT",
    tags: ["Leadership", "Public Speaking"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/muslim.jpeg",
    img: "assets/img/sertifikasi/SMA/muslim.jpeg",
    c: "#f5ecf7",
  },
  {
    id: "",
    t: "Tahfidz Al-Qur'an (Hafidz Qur'an) Certificate",
    by: "Ministry of Religious Affairs",
    cat: "Non-IT",
    tags: ["Religious", "Tahfidz"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/hafiz.jpeg",
    img: "assets/img/sertifikasi/SMA/hafiz.jpeg",
    c: "#e8f3ee",
  },
  {
    id: "",
    t: "Certificate of Achievement - Taekwondo Championship",
    by: "Taekwondo Indonesia",
    cat: "Non-IT",
    tags: ["Sports", "Martial Arts"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/taekwondo.jpeg",
    img: "assets/img/sertifikasi/SMA/taekwondo.jpeg",
    c: "#f7f1de",
  },
  {
    id: "",
    t: "National Level Participant - Prisma Islamic Science Competition 1",
    by: "Prisma Science Competition",
    cat: "Non-IT",
    tags: ["Academic", "National"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/prisma.jpg",
    img: "assets/img/sertifikasi/SMA/prisma.jpg",
    c: "#f7f1de",
  },
  {
    id: "",
    t: "National Level Participant - Prisma Science Competition 2",
    by: "Prisma Science Competition",
    cat: "Non-IT",
    tags: ["Science", "National"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/prisma2.jpg",
    img: "assets/img/sertifikasi/SMA/prisma2.jpg",
    c: "#f8f6ef",
  },
  {
    id: "",
    t: "Certificate of Appreciation - OSIM MAN 1 Lahat (Period 1)",
    by: "Ministry of Religious Affairs (MAN 1 Lahat)",
    cat: "Non-IT",
    tags: ["Organization", "Appreciation"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/osim1.jpeg",
    img: "assets/img/sertifikasi/SMA/osim1.jpeg",
    c: "#eef3fb",
  },
  {
    id: "",
    t: "Certificate of Appreciation - OSIM MAN 1 Lahat (Period 2)",
    by: "Ministry of Religious Affairs (MAN 1 Lahat)",
    cat: "Non-IT",
    tags: ["Organization", "Leadership"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/osim2.jpeg",
    img: "assets/img/sertifikasi/SMA/osim2.jpeg",
    c: "#e8f3ee",
  },
  {
    id: "",
    t: "Certificate of Participation - Madrasah Religious & Academic Event",
    by: "Ministry of Religious Affairs (Kemenag)",
    cat: "Non-IT",
    tags: ["Academic", "Madrasah"],
    date: "SMA",
    v: "",
    pdf: "assets/img/sertifikasi/SMA/kemenag.jpeg",
    img: "assets/img/sertifikasi/SMA/kemenag.jpeg",
    c: "#e8f3ee",
  },

  // MEDIA COVERAGE (10 LIPUTAN)
  {
    id: "",
    t: "Pemberian Sertifikat Tingkat Aliyah dalam Ajang MYRES Madrasah Se-Indonesia",
    by: "Lahat Pos (Disway)",
    cat: "Media Coverage",
    tags: ["MYRES", "National Research", "Media"],
    date: "Media Coverage",
    v: "",
    pdf: "https://lahatpos.disway.id/sekolahku/read/637453/pemberian-sertifikat-tingkat-aliyah-dalam-ajang-myres-madrasah-se-indonesia",
    img: "assets/img/media/pemberian.png",
    c: "#eef3fb",
  },
  {
    id: "",
    t: "Kepala MAN 1 Lahat dan TIM MYRES MAN 1 Lahat Lakukan Kunjungan Dengan Bupati Kab. Lahat",
    by: "Kemenag Sumsel",
    cat: "Media Coverage",
    tags: ["MYRES", "Academic", "Media"],
    date: "Media Coverage",
    v: "",
    pdf: "https://sumsel.kemenag.go.id/berita/kepala-man-1-lahat-dan-tim-myres-man-1-lahat-lakukan-kunjungan-dengan-bupati-kablahat",
    img: "assets/img/media/bupati.png",
    c: "#e8f3ee",
  },
  {
    id: "",
    t: "Penelitian Sosial & Humaniora MYRES",
    by: "Media Coverage",
    cat: "Media Coverage",
    tags: ["MYRES", "Research", "Publication"],
    date: "Media Coverage",
    v: "",
    pdf: "https://share.google/BKhmozXUmyUgJB05v",
    img: "assets/img/media/penelitian.png",
    c: "#eef3fb",
  },
  {
    id: "",
    t: "Kepala MAN 1 Lahat dan Peserta Mengikuti Zoom MYRES",
    by: "Media Coverage",
    cat: "Media Coverage",
    tags: ["MYRES", "Academic"],
    date: "Media Coverage",
    v: "",
    pdf: "https://sumsel.kemenag.go.id/berita/kepala-man-1-lahat-dan-peserta-myres-mengikuti-zoom-metting-pembukaan-dan-pembekalan-presentasi-proposal-myres-2022",
    img: "assets/img/media/kepala.png",
    c: "#f4f8fc",
  },
  {
    id: "",
    t: "Lens Fighter Juara VLOG",
    by: "Media Coverage",
    cat: "Media Coverage",
    tags: ["Vlog", "Multimedia", "Winner"],
    date: "Media Coverage",
    v: "",
    pdf: "https://share.google/NZmjKjFrnq9gL4WC9",
    img: "assets/img/media/lens-vlog.png",
    c: "#f5ecf7",
  },
  {
    id: "",
    t: "Tim Jurnalis MAN 1 Lahat Berpartisipasi dalam Perlombaan Vlog",
    by: "Kemenag Sumsel",
    cat: "Media Coverage",
    tags: ["Journalism", "Vlog", "Multimedia"],
    date: "Media Coverage",
    v: "",
    pdf: "https://sumsel.kemenag.go.id/berita/tim-jurnalis-man-1-lahat-berpartisipasi-dalam-perlombaan-vlog",
    img: "assets/img/media/timjurnalis.png",
    c: "#f2f5f0",
  },
  {
    id: "",
    t: "Pemuda Prestasi",
    by: "Media Coverage",
    cat: "Media Coverage",
    tags: ["Achievement", "Youth", "Media"],
    date: "Media Coverage",
    v: "",
    pdf: "https://share.google/hZ56d8gBoTfXwaVGe",
    img: "assets/img/media/prestasi.png",
    c: "#f7f1de",
  },
  {
    id: "",
    t: "Pengurus OSIM MAN 1 Lahat Dilantik Kepala Madrasah Dra. Sumila",
    by: "Lahat Pos (Disway)",
    cat: "Media Coverage",
    tags: ["Leadership", "Organization"],
    date: "Media Coverage",
    v: "",
    pdf: "https://lahatpos.disway.id/pendidikan/read/637877/pengurus-osim-man-1-lahat-dilantik-kepala-madrasah-dra-sumila",
    img: "assets/img/media/osim.png",
    c: "#f8f6ef",
  },
  {
    id: "",
    t: "OSIM MAN 1 Lahat Gelar Debat Calon Ketua dan Wakil Ketua Periode 2022/2023",
    by: "Kemenag Sumsel",
    cat: "Media Coverage",
    tags: ["Leadership", "Organization", "Media"],
    date: "Media Coverage",
    v: "",
    pdf: "https://sumsel.kemenag.go.id/berita/osim-man-1-lahat-gelar-debat-calon-ketua-dan-wakil-ketua-periode-20222023",
    img: "assets/img/media/debat.png",
    c: "#f2f2f0",
  },
  {
    id: "",
    t: "MAN 1 Lahat Gelar Pemilihan OSIM Periode 2022/2023",
    by: "Kemenag Sumsel",
    cat: "Media Coverage",
    tags: ["Leadership", "Organization", "Media"],
    date: "Media Coverage",
    v: "",
    pdf: "https://sumsel.kemenag.go.id/berita/man-1-lahat-gelar-pemilihan-osim-periode-20222023",
    img: "assets/img/media/waketos.png",
    c: "#f2f2f0",
  },
];

const ccats = [
  "All",
  "Internship",
  "Scholarship",
  "Software Engineering",
  "Ai",
  "Programming",
  "Non-IT",
  "Media Coverage",
];

/* ============ TERJEMAHAN ============ */
const T = {
  id: {
    n0: "Beranda",
    now: "Sekarang",
    n1: "Tentang",
    n2: "Proyek",
    n3: "Pencapaian",
    n4: "Kontak",
    wa: "Hubungi saya melalui WhatsApp",
    h1: "Mengembangkan pengalaman pengguna yang berkualitas.",
    hp: "Build IT, Test IT, Document IT, Make IT Useful",
    cta: "Punya Ide? Yuk Ngobrol",
    h_about: "Tentang & Pengalaman",
    prof: "Profil",
    about:
      "Saya seorang Full-Stack Web dan Mobile Developer yang berdomisili di Muara Enim, Sumatera Selatan, Indonesia, sekaligus mahasiswa Teknik Informatika di Politeknik Negeri Sriwijaya. " +
      "Saya berfokus membangun website dan aplikasi mobile dari sisi antarmuka hingga sistem, dengan prinsip membangun, menguji, dan mendokumentasikan teknologi agar benar-benar bermanfaat bagi pengguna.",
    deg: "Mahasiswa Teknik Informatika",
    h_tech: "Teknologi Pilihan",
    h_flow: "Alur Kerja",
    h_pj: "Karya yang Dibuat",
    h_cert: "Sertifikasi & Liputan Media",
    h_ct: "Yuk, Ngobrol!",
    ctp: "Punya proyek menarik atau sekadar ingin menyapa? Silakan hubungi saya!",
    all: "Semua",
    more: "Tampilkan Semua",
    less: "Tampilkan Lebih Sedikit",
    bn: "Dirancang rapi, responsif, dan andal di produksi",
    bp:
      "Setiap proyek disusun dengan kode modular yang mudah dirawat, tata letak " +
      "responsif, dan interaksi yang nyaman dipakai.",
    b1: "Arsitektur modular yang mudah dirawat",
    b2: "Responsif di layar mobile maupun desktop",
    b3: "Performa ringan dengan interaksi mulus",
    fn: "Nama Anda",
    fe: "Alamat Email",
    fm: "Pesan",
    send: "Kirim Pesan",
    pn: "Masukkan nama lengkap Anda",
    pe: "nama@email.com",
    pm: "Apa yang ingin Anda sampaikan?",
    sent: "Pesan berhasil terkirim! Terima kasih telah menghubungi.",
    pdf: "Lihat PDF Sertifikat",
    newsBtn: "Baca Berita",
    ver: "Verifikasi",
    cert: "Lihat Sertifikat",
    liveBtn: "Kunjungi Web",
    privBtn: "Private / Internal",
  },
  en: {
    n0: "Home",
    now: "Present",
    n1: "About",
    n2: "Projects",
    n3: "Achievements",
    n4: "Contact",
    wa: "Contact me via WhatsApp",
    h1: "Crafting quality user experiences.",
    hp: "Build IT, Test IT, Document IT, Make IT Useful",
    cta: "Got an Idea? Let's Talk",
    h_about: "About & Experience",
    prof: "Profile",
    about:
      "I'm a Full-Stack Web and Mobile Developer based in Muara Enim, South Sumatra, Indonesia, and an Informatics Engineering student at Politeknik Negeri Sriwijaya. " +
      "I focus on building websites and mobile apps from interface to system, guided by a simple principle: build, test, and document technology so it is genuinely useful to its users.",
    deg: "Informatics Engineering Student",
    h_tech: "Tech Stack",
    h_flow: "Workflow",
    h_pj: "Selected Work",
    h_cert: "Certifications & Media Coverage",
    h_ct: "Let's Talk!",
    ctp: "Have an interesting project or just want to say hi? Reach out!",
    all: "All",
    more: "Show All",
    less: "Show Less",
    bn: "Designed neatly, responsive, and reliable in production",
    bp:
      "Every project is built with maintainable modular code, responsive " +
      "layouts, and smooth interactions.",
    b1: "Modular architecture that's easy to maintain",
    b2: "Responsive on both mobile and desktop",
    b3: "Lightweight performance with smooth interactions",
    fn: "Your Name",
    fe: "Email Address",
    fm: "Message",
    send: "Send Message",
    pn: "Enter your full name",
    pe: "you@example.com",
    pm: "What would you like to say?",
    sent: "Message sent successfully! Thank you for reaching out.",
    pdf: "View Certificate PDF",
    newsBtn: "Read Article",
    ver: "Verify",
    cert: "View Certificate",
    liveBtn: "Live Web",
    privBtn: "Private / Internal",
  },
};