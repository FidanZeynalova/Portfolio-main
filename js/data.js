/* ============================================================
   Mətnlər {az:"...", en:"..."} formatındadır.
   ============================================================ */
const SITE = {
  name: "Fidan Zeynalova", initials: "FZ",
  photo: "assets/images/main.png",
  cv: "assets/pdf/Fidan_Zeynalova_Az.pdf",         // CV PDF faylınız
  email: "fidanzeynalova2005@example.com",
  linkedin: "https://www.linkedin.com/in/fidanzeynalovaa/",
  github: "https://github.com/FidanZeynalova",
  roles: {
    az: ["Data Analitik", "Power BI Developer", "IT Support"],
    en: ["Data Analyst", "Power BI Developer", "IT Support"]
  },
  stats: [
    { n: 5, s: "+", az: "İl təcrübə", en: "Years experience" },
    { n: 35, s: "+", az: "BI Dashboard", en: "BI dashboards" },
    { n: 99.2, s: "%", az: "SLA icra", en: "SLA compliance" }
  ]
};

const UI = {
  az: {
    nav: { about: "Haqqımda", skills: "Bacarıqlar", experience: "Təcrübə", education: "Təhsil", certs: "Sertifikatlar", projects: "Layihələr", contact: "Əlaqə" },
    hello: "Salam, mən", iam: "Mən", cta: "Əlaqə saxla", cv: "⬇ CV yüklə", verify: "Doğrula", soft: "Soft Skills",
    sec: { about: ["Haqqımda", "Mən kiməm?"], skills: ["Bacarıqlar", "Texniki və şəxsi bacarıqlar"], experience: ["Karyera", "İş təcrübəsi"], education: ["Akademik", "Təhsil və kurslar"], certs: ["Sertifikatlar", "Peşəkar sertifikatlar"], projects: ["Portfolio", "Seçilmiş layihələr"], vol: ["İcma", "Könüllülük"], contact: ["Əlaqə", "Birlikdə işləyək"] },
    f: { n: "Adınız", e: "E-poçt", m: "Mesajınız", s: "Mesaj göndər" }, rights: "Bütün hüquqlar qorunur.", top: "Yuxarı"
  },
  en: {
    nav: { about: "About", skills: "Skills", experience: "Experience", education: "Education", certs: "Certificates", projects: "Projects", contact: "Contact" },
    hello: "Hi, I'm", iam: "I'm a", cta: "Contact me", cv: "⬇ Download CV", verify: "Verify", soft: "Soft Skills",
    sec: { about: ["About", "Who am I?"], skills: ["Skills", "Technical & soft skills"], experience: ["Career", "Work experience"], education: ["Academic", "Education & courses"], certs: ["Certificates", "Professional certificates"], projects: ["Portfolio", "Featured projects"], vol: ["Community", "Volunteering"], contact: ["Contact", "Let's work together"] },
    f: { n: "Your name", e: "Email", m: "Message", s: "Send message" }, rights: "All rights reserved.", top: "Top"
  }
};

const DATA = {
  hero: {
    az: { a: "Məlumatları aydın qərara, IT sistemləri", b: "etibarlı dəstəyə", c: "çevirirəm.", sub: "SQL, Power BI və Python ilə prosesləri avtomatlaşdırır, yüksək SLA standartlı texniki dəstək qururam." },
    en: { a: "Turning raw data into clear decisions and IT into", b: "reliable support.", c: "", sub: "I automate reporting with SQL, Power BI and Python while running high-SLA IT operations." }
  },
  strip: ["Data Analytics", "Power BI", "SQL", "Python", "IT Support", "SLA", "ETL"],
  about: {
    az: "Mürəkkəb biznes məlumatlarını SQL, Power BI və Python vasitəsilə aydın idarəetmə panellərinə çevirirəm. Eyni zamanda IT infrastrukturunun fasiləsiz işləməsini və insidentlərin SLA çərçivəsində həllini təmin edirəm.",
    en: "I turn complex business data into clear dashboards with SQL, Power BI and Python, while keeping IT infrastructure running and resolving incidents within SLA."
  },
  skills: [
    { i: "🌐", az: "Frontend", en: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Tailwind","React","Node.js"] },
    { i: "🗄️", az: "Verilənlər bazası", en: "Database", items: ["Power BI", "Excell", "MySQL", "Python"] },
    { i: "🛠️", az: "IT Support", en: "IT Support", items: ["Active Directory", "OutLook", "Windows", "Git"] },
    { i: "📊", az: "BI alətləri", en: "BI tools", items: ["Power BI", "Tableau", "Excel (VBA)", "Figma"] }
  ],
  soft: [
    { i: "🧠", az: "Analitik düşüncə", en: "Analytical thinking" },
    { i: "💬", az: "Komanda ünsiyyəti", en: "Communication" },
    { i: "🔍", az: "Problem həlli", en: "Problem solving" },
    { i: "⏱️", az: "Vaxt idarəetməsi", en: "Time management" },
    { i: "🎓", az: "Mentorluq", en: "Mentoring" }
  ],
  edu: [
    { az: "İnformasiya Texnologiyaları (Bakalavr)", en: "B.Sc. Information Technology", org: "Azərbaycan Texniki Universiteti", per: "2022 — 2026" },
    { az: "Frontend yönümlü full-stack", en: "Frontend-focused full-stack", org: "Code Academy", per: "09.2023-04.2025" },
    { az: " Frontend Development İntern", en: " Frontend Development İntern", org: "CodeAlpha", per: "2025" },
    { az: "Power BI Data Analyst (PL-300)", en: "Power BI Data Analyst (PL-300)", org: "İnStudy with DMA", per: "2026" },
  ],
certs: [
  { i: "📈", title: "Google Data Analytics", issuer: "Google / Coursera", date: "2024", id: "ID: GDA-0000", img: "assets/images/wallpaper.jpg"},
  { i: "📊", title: "Power BI Data Analyst (PL-300)", issuer: "Microsoft", date: "2023", id: "ID: PL300-0000", img: "assets/images/main.png", url: "https://learn.microsoft.com" },
  { i: "📊", title: "Power BI Data Analyst (PL-300)", issuer: "Microsoft", date: "2023", id: "ID: PL300-0000", img: "assets/images/main.png", url: "https://learn.microsoft.com" },
],
  projects: [
    {
      i: "🎛️", az: "IT Tiket & SLA Paneli", en: "IT Ticket & SLA Dashboard", tech: ["Power BI", "PostgreSQL", "Python"], gh: SITE.github, demo: SITE.github,
      d: { az: "İnsidentlərin həll müddətini və SLA pozuntularını real vaxtda izləyən panel.", en: "Dashboard tracking resolution times and SLA breaches in real time." }
    },
    {
      i: "🔮", az: "Müştəri İtkisi (Churn) Analizi", en: "Customer Churn Analytics", tech: ["Python", "SQL", "Streamlit"], gh: SITE.github, demo: SITE.github,
      d: { az: "Risk qruplarını müəyyən edən Python və interaktiv hesabat layihəsi.", en: "Predictive retention analysis and cohort visualization in Python." }
    }
  ],
  vol: [
  {
    i: "🤝", az: "Gənc Analitiklər üçün Mentorluq", en: "Data Mentorship Workshop",
    org: "Tech Community Baku", date: "2025",
    img: "assets/images/main.png",
    link: "https://www.linkedin.com/posts/...",
    d: { az: "Tələbələrə data analitika təlimi keçdim.", en: "Ran a data analytics session for students." }
  },
    {
    i: "👩‍💻", az: "Women in Tech Seminarı", en: "Women in Tech Seminar",
    org: "Digital Volunteering", date: "2024",
    img: "assets/images/vol2.jpg",
    link: "https://www.linkedin.com/posts/...",
    d: { az: "IT savadlılığı üzrə seminar təşkil etdim.", en: "Organized an IT literacy seminar." }
  }
  ]
};
