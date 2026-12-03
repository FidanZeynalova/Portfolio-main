/* ============================================================
   Mətnlər {az:"...", en:"..."} formatındadır.
   ============================================================ */
const SITE = {
  name: "Fidan Zeynalova", initials: "FZ",
  photo: "assets/images/wallpaper.jpg",   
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
    { i: "🌐", az: "Frontend", en: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Tailwind"] },
    { i: "🐍", az: "Skriptlər", en: "Scripting", items: ["Python (Pandas)", "PowerShell", "Bash", "REST API"] },
    { i: "🗄️", az: "Verilənlər bazası", en: "Database", items: ["PostgreSQL", "MS SQL", "MySQL", "ETL"] },
    { i: "🛠️", az: "IT Support", en: "IT Support", items: ["Active Directory", "Jira SM", "Linux / Windows", "Git"] },
    { i: "📊", az: "BI alətləri", en: "BI tools", items: ["Power BI", "Tableau", "Excel (VBA)", "Figma"] }
  ],
  soft: [
    { i: "🧠", az: "Analitik düşüncə", en: "Analytical thinking" },
    { i: "💬", az: "Komanda ünsiyyəti", en: "Communication" },
    { i: "🔍", az: "Problem həlli", en: "Problem solving" },
    { i: "⏱️", az: "Vaxt idarəetməsi", en: "Time management" },
    { i: "🎓", az: "Mentorluq", en: "Mentoring" }
  ],
  exp: [
    { co: "Şirkət adı 1", az: "Senior Data Analitik", en: "Senior Data Analyst", per: "2023 — ...",
      b: { az: ["Power BI və SQL ilə hesabatları avtomatlaşdırıb hesabat müddətini 65% azaltdım.", "Python ilə tiket kateqorizasiyasını avtomatlaşdırdım."], en: ["Automated KPI dashboards in Power BI & SQL, cutting reporting time by 65%.", "Built Python scripts for ticket triage."] } },
    { co: "Şirkət adı 2", az: "Data Analitik", en: "Data Analyst", per: "2021 — 2023",
      b: { az: ["Churn analizləri ilə saxlama kampaniyalarının effektivliyini 18% artırdım.", "PostgreSQL sorğularını optimallaşdırdım."], en: ["Churn analyses improved retention ROI by 18%.", "Optimized PostgreSQL queries 3x faster."] } },
    { co: "Şirkət adı 3", az: "IT Support Mütəxəssisi", en: "IT Support Specialist", per: "2019 — 2021",
      b: { az: ["250+ əməkdaş üçün AD, VPN və iş stansiyası dəstəyi.", "Onboarding təlimatları hazırladım."], en: ["Supported 250+ staff (AD, VPN, endpoints).", "Wrote onboarding runbooks."] } }
  ],
  edu: [
    { az: "İnformasiya Texnologiyaları (Bakalavr)", en: "B.Sc. Information Technology", org: "Universitet adı", per: "2015 — 2019" },
    { az: "Google Data Analytics", en: "Google Data Analytics", org: "Coursera / Google", per: "2024" },
    { az: "Power BI Data Analyst (PL-300)", en: "Power BI Data Analyst (PL-300)", org: "Microsoft Learn", per: "2023" },
    { az: "ITIL 4 Foundation", en: "ITIL 4 Foundation", org: "AXELOS", per: "2022" }
  ],
  certs: [
    { i: "📈", title: "Google Data Analytics", issuer: "Google / Coursera", date: "2024", id: "ID: GDA-0000", url: "https://coursera.org" },
    { i: "📊", title: "Power BI Data Analyst (PL-300)", issuer: "Microsoft", date: "2023", id: "ID: PL300-0000", url: "https://learn.microsoft.com" },
    { i: "🛡️", title: "ITIL 4 Foundation", issuer: "AXELOS", date: "2022", id: "ID: ITIL4-0000", url: "https://axelos.com" }
  ],
  projects: [
    { i: "🎛️", az: "IT Tiket & SLA Paneli", en: "IT Ticket & SLA Dashboard", tech: ["Power BI", "PostgreSQL", "Python"], gh: SITE.github, demo: SITE.github,
      d: { az: "İnsidentlərin həll müddətini və SLA pozuntularını real vaxtda izləyən panel.", en: "Dashboard tracking resolution times and SLA breaches in real time." } },
    { i: "🔮", az: "Müştəri İtkisi (Churn) Analizi", en: "Customer Churn Analytics", tech: ["Python", "SQL", "Streamlit"], gh: SITE.github, demo: SITE.github,
      d: { az: "Risk qruplarını müəyyən edən Python və interaktiv hesabat layihəsi.", en: "Predictive retention analysis and cohort visualization in Python." } }
  ],
  vol: [
    { i: "🤝", az: "Gənc Analitiklər üçün Mentorluq", en: "Data Mentorship Workshop", org: "Tech Community Baku", date: "2025" },
    { i: "👩‍💻", az: "Women in Tech Seminarı", en: "Women in Tech Seminar", org: "Digital Volunteering", date: "2024" }
  ]
};
