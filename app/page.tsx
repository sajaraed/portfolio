"use client";
import React, { useState, useEffect, useRef } from "react";

type Language = "en" | "ar";

interface Skill {
  name: string;
  level: number;
}

interface SkillCard {
  title: { en: string; ar: string };
  skills: Skill[];
}

interface Project {
  title: string;
  desc: { en: string; ar: string };
  tech: string[];
  image: string;
  demo: string;
  github: string;
}

function levelColors(level: number) {
  if (level >= 95)
    return { text: "text-emerald-400", bar: "from-emerald-500 to-teal-400" };
  if (level >= 90)
    return { text: "text-cyan-400", bar: "from-cyan-500 to-sky-400" };
  if (level >= 85)
    return { text: "text-blue-400", bar: "from-blue-500 to-indigo-400" };
  return { text: "text-amber-400", bar: "from-amber-500 to-orange-400" };
}

function Reveal({
  children,
  className = "",
  delay = 0,
  id,
}: {
  children: React.ReactNode | ((visible: boolean) => React.ReactNode);
  className?: string;
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px 100px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id={id}
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={`reveal-shell ${entered ? "reveal-entered" : ""} ${className}`}
    >
      {typeof children === "function" ? children(entered) : children}
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState("#about-section");
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const isAr = lang === "ar";

  // Check scroll position to style navbar and toggle scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top handler
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Close mobile menu on clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  // Keep the matching navigation link highlighted while its section is active
  useEffect(() => {
    const sectionIds = [
      "about-section",
      "skills",
      "experience",
      "education",
      "projects",
      "contact",
    ];

    const updateActiveSection = () => {
      const activationLine = 150;
      let currentSection = "#about-section";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentSection = `#${id}`;
        }
      }

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
  }, [lang, isAr]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const t = {
    en: {
      navAbout: "About",
      navSkills: "Skills",
      navExp: "Experience",
      navProjects: "Projects",
      navEdu: "Education",
      navContact: "Contact",
      letstalk: "Let's talk",
      menu: "Menu",
      badge: "Available for freelance & full-time roles",
      greeting: "Hello, I'm Saja.",
      roleLine1: "Front-End",
      roleLine2: "Developer",
      roleLine3: "& UI Enthusiast",
      bio: "I build responsive user interfaces, interactive web applications, and modern digital experiences using React.js, Next.js, Tailwind CSS, and modern web technologies.",
      viewProjects: "View Projects",
      downloadCv: "Download CV",

      aboutTag: "ABOUT",
      aboutTitle: "Engineering ideas into real, intelligent products.",
      aboutDesc1:
        "I'm a Computer Science student and front-end focused developer based in Gaza, shipping responsive user interfaces that pair clean modern architecture with smooth interactive experiences. I care about clean code, intuitive UI/UX design, and web apps that quietly do the right thing for the people using it.",
      aboutDesc2:
        "Over the last few years I've built platforms for local projects, student applications and freelance clients — from interactive dashboards to full web stores — and I love turning a vague brief into a measurable result.",
      pillStudent: "🎓 Computer Science Student",
      pillDev: "💻 Front-End Developer",
      stats: [
        { value: "3+", label: "Years Experience" },
        { value: "15+", label: "Projects Completed" },
        { value: "Next.js", label: "Frontend Specialist" },
        { value: "UI/UX", label: "Modern Interfaces" },
      ],

      toolkitTitle: "A practical, modern toolkit.",
      toolkitSub:
        "The technologies I reach for to design, ship and scale reliable software.",
      skillsWord: "skills",
      trackTitle: "A short, focused track record.",
      trackSub: "Shipping real systems for real teams.",
   experiences: [
  {
    tag: "INTERNSHIP",
    title: "Front-End Developer Intern",
    org: "Tech Code — Gaza | 120 Hours",
    points: [
      "Developed responsive web pages and reusable UI components.",
      "Implemented responsive layouts for all devices.",
      "Applied Git and GitHub for version control.",
      "Collaborated on front-end tasks and UI improvements.",
    ],
  },
  {
    tag: "FIELD TRAINING",
    title: "Front-End Developer Trainee",
    org: "Code Tech — Field Training | 120 Hours",
    points: [
      "Completed 120 hours of supervised training through Al-Azhar University.",
      "Practiced front-end development using HTML, CSS, and React.js.",
      "Worked on building and improving web layouts and user interfaces.",
    ],
  },
  {
    tag: "PROFESSIONAL DEVELOPMENT",
    title: "Corporate Business Environment Diploma",
    org: "Palestinian Academy | Oct – Dec 2026 | 50 Hours",
    points: [
      "Completed training covering 10 key business areas, including sales, marketing, customer service, and administration.",
      "Covered Sales Consulting, Social Media Management, Ads Management, Social Media Sales, Call Center Operations, Direct Sales, Customer Retention, Collections, Account Management, and Back Office Operations.",
      "Developed practical skills in Microsoft Excel, Data Entry, Customer Service, Communication, and Administrative Support.",
    ],
  },
],

      eduTag: "EDUCATION",
      eduTitle: "Academic foundation.",
      universityName: "Al-Azhar University – Gaza",
      degreeName: "B.Sc. in Computer Science",
      gradeLabel: "Grade",
      gradeValue: "Very Good — 85.77%",

      projectsTitle: "Featured projects.",
      projectsSub: "A few systems I've designed, built and shipped end-to-end.",
      liveDemo: "Live Demo",
      github: "GitHub",
      letBuild: "Let's build something.",
      letBuildSub:
        "Have a project, role or idea in mind? I'd love to hear about it.",
      footer: "© 2026 Saja Alwahedi. All Rights Reserved.",
      scrollTopTitle: "Scroll to top",
    },
    ar: {
      navAbout: "عني",
      navSkills: "المهارات",
      navExp: "الخبرة",
      navProjects: "المشاريع",
      navEdu: "التعليم",
      navContact: "تواصل معي",
      letstalk: "دعنا نتحدث",
      menu: "القائمة",
      badge: "متاحة للأعمال الحرّة والوظائف الدائمة",
      greeting: "مرحباً، أنا سجى.",
      roleLine1: "مطورة واجهات",
      roleLine2: "أمامية",
      roleLine3: "ومصممة ويب",
      bio: "أقوم ببناء واجهات مستخدم متجاوبة، وتطبيقات ويب تفاعلية وعصرية باستخدام React.js و Next.js و Tailwind CSS وأحدث تقنيات الويب.",
      viewProjects: "عرض المشاريع",
      downloadCv: "تحميل السيرة الذاتية",

      aboutTag: "عني",
      aboutTitle: "تحويل الأفكار إلى منتجات حقيقية وذكية.",
      aboutDesc1:
        "أنا طالبة علوم حاسوب ومطورة واجهات أمامية مقيمة في غزة، أقوم بتطوير واجهات مستخدم متجاوبة تجمع بين التصميم العصري والأداء السلس. أهتم بكتابة كود نظيف، تصميم تجربة مستخدم بديهية، وتطبيقات ويب تقدم أفضل قيمة للمستخدمين.",
      aboutDesc2:
        "خلال السنوات الأخيرة، قمت ببناء منصات ومشاريع متعددة — بدءاً من لوحات التحكم التفاعلية وصولاً إلى المتاجر الإلكترونية — وأسعى دائماً لتحويل الأفكار البسيطة إلى نتائج مبهرة وملموسة.",
      pillStudent: "🎓 طالبة علوم حاسوب",
      pillDev: "💻 مطورة واجهات أمامية",
      stats: [
        { value: "+3", label: "سنوات خبرة" },
        { value: "+15", label: "مشروع منجز" },
        { value: "Next.js", label: "تخصص الواجهات" },
        { value: "UI/UX", label: "واجهات عصرية" },
      ],

      toolkitTitle: "أدوات عملية وعصرية.",
      toolkitSub:
        "التقنيات التي أستخدمها لتصميم وتطوير برمجيات موثوقة وعالية الأداء.",
      skillsWord: "مهارات",
      trackTitle: "مسيرة مهنية مركزة.",
      trackSub: "تطوير أنظمة وتطبيقات حقيقية لفرق عمل متميزة.",
    experiences: [
  {
    tag: "تدريب عملي",
    title: "متدربة مطورة واجهات أمامية",
    org: "Tech Code — غزة | 120 ساعة",
    points: [
      "تطوير صفحات ويب متجاوبة ومكونات واجهة قابلة لإعادة الاستخدام.",
      "تنفيذ تصاميم متجاوبة تعمل على مختلف الأجهزة.",
      "استخدام Git وGitHub لإدارة الإصدارات.",
      "التعاون في مهام تطوير الواجهات الأمامية وتحسين تجربة المستخدم.",
    ],
  },
  {
    tag: "تدريب ميداني",
    title: "متدربة تطوير واجهات أمامية",
    org: "Code Tech — تدريب ميداني | 120 ساعة",
    points: [
      "إتمام 120 ساعة تدريبية بإشراف جامعة الأزهر.",
      "التدرب على تطوير الواجهات باستخدام HTML وCSS وReact.js.",
      "العمل على بناء وتحسين تخطيطات الويب وواجهات المستخدم.",
    ],
  },
  {
    tag: "التطوير المهني والشخصي",
    title: "دبلومة بيئة الشركات",
    org: "الأكاديمية الفلسطينية | أكتوبر – ديسمبر 2026 | 50 ساعة",
    points: [
      "إتمام تدريب شمل 10 مجالات أساسية في بيئة الشركات، منها المبيعات والتسويق وخدمة العملاء والإدارة.",
      "التدرب على استشارات المبيعات، وإدارة منصات التواصل الاجتماعي والإعلانات، ومبيعات التواصل الاجتماعي، وعمليات مراكز الاتصال، والمبيعات المباشرة، والاحتفاظ بالعملاء، والتحصيل، وإدارة الحسابات، والعمليات الإدارية الخلفية.",
      "اكتساب مهارات عملية في Microsoft Excel وإدخال البيانات وخدمة العملاء والتواصل والدعم الإداري.",
    ],
  },
],

      eduTag: "التعليم",
      eduTitle: "الأساس الأكاديمي.",
      universityName: "جامعة الأزهر – غزة",
      degreeName: "بكالوريوس في علوم الحاسوب",
      gradeLabel: "التقدير",
      gradeValue: "جيد جداً — 85.77%",

      projectsTitle: "أبرز المشاريع.",
      projectsSub: "مشاريع قمت بتصميمها، بنائها وإطلاقها من البداية للنهاية.",
      liveDemo: "معاينة مباشرة",
      github: "جيت هب",
      letBuild: "لنبدأ البناء.",
      letBuildSub: "لديك مشروع، دور وظيفي أو فكرة في ذهنك؟ يسعدني سماعها.",
      footer: "© 2026 سجى الوحيدي. جميع الحقوق محفوظة.",
      scrollTopTitle: "الرجوع للأعلى",
    },
  };

  const currentT = t[lang];

  const navItems = [
    { href: "#about-section", label: currentT.navAbout },
    { href: "#skills", label: currentT.navSkills },
    { href: "#experience", label: currentT.navExp },
    { href: "#projects", label: currentT.navProjects },
    { href: "#education", label: currentT.navEdu },
    { href: "#contact", label: currentT.navContact },
  ];

  const skillCards: SkillCard[] = [
    {
      title: { en: "Frontend", ar: "الواجهات الأمامية" },
      skills: [
        { name: "React.js", level: 96 },
        { name: "Next.js", level: 90 },
        { name: "TypeScript", level: 95 },
        { name: "Tailwind CSS", level: 95 },
        { name: "JavaScript", level: 94 },
        { name: "HTML5", level: 97 },
        { name: "CSS3", level: 95 },
      ],
    },
    {
      title: { en: "Programming", ar: "البرمجة" },
      skills: [
        { name: "Java", level: 88 },
        { name: "C++", level: 85 },
        { name: "Python", level: 80 },
        { name: "Algorithms", level: 82 },
      ],
    },
    {
      title: { en: "Tools", ar: "الأدوات" },
      skills: [
        { name: "Git", level: 92 },
        { name: "GitHub", level: 92 },
        { name: "Vite", level: 90 },
        { name: "VS Code", level: 95 },
      ],
    },
    {
      title: { en: "APIs & DB", ar: "واجهات برمجية وقواعد بيانات" },
      skills: [
        { name: "REST APIs", level: 88 },
        { name: "LocalStorage", level: 95 },
        { name: "SQL", level: 85 },
        { name: "Responsive UI", level: 95 },
      ],
    },
  ];

  const projects: Project[] = [
    {
      title: "NEXA Analytics",
      desc: {
        en: "A bilingual business analytics dashboard for managing customers, products, sales, expenses, and tracking business performance through interactive insights and reports.",
        ar: "لوحة تحكم ذكية ثنائية اللغة لإدارة العملاء والمنتجات والمبيعات والمصروفات، ومتابعة أداء الأعمال من خلال الإحصائيات والتقارير التفاعلية.",
      },
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      image: "/N-A.jpeg",
      demo: "https://nexa-analytics-y846.vercel.app",
      github: "https://github.com/sajaraed/NEXA-Analytics",
    },
    {
      title: "Wafaa English",
      desc: {
        en: "An interactive English learning platform featuring organized lessons, grammar explanations, vocabulary, reading tips, search, filters, and private lesson booking.",
        ar: "منصة تعليمية تفاعلية لتعلم اللغة الإنجليزية، تضم دروسًا منظمة في القواعد والمفردات والقراءة، مع البحث والتصفية وإمكانية حجز الدروس الخصوصية.",
      },
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      image: "/W-E.jpeg",
      demo: "https://englishwafaa.vercel.app/",
      github: "https://github.com/sajaraed/english_wafaa",
    },
    {
      title: "Nest Furniture",
      desc: {
        en: "A high-performance Luxury Minimalist furniture e-commerce web application built with Next.js, TypeScript, and Tailwind CSS. Features full bilingual Arabic/English (RTL/LTR) support, interactive product filtering, shopping cart drawer, and a seamless mobile-first UX.",
        ar: "تطبيق متجر إلكتروني فاخر وعصري للأثاث مبني باستخدام Next.js وTypeScript وTailwind CSS، يدعم اللغتين العربية والإنجليزية (RTL/LTR) بالكامل مع فلترة تفاعلية للمنتجات وسلة تسوق جانبية.",
      },
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      image: "/N-F.jpeg",
      demo: "https://nest-furniture-yx1z.vercel.app/",
      github: "https://github.com/sajaraed/nest-furniture",
    },
    {
      title: "Glass Weather Dashboard",
      desc: {
        en: "A modern weather dashboard featuring Glassmorphism design, dark/light themes, and interactive maps.",
        ar: "لوحة تحكم للطقس بتصميم زجاجي عصري مع خرائط تفاعلية ودعم كامل للوضع الداكن.",
      },
      tech: ["HTML5", "Tailwind CSS", "JavaScript", "Leaflet API"],
      image: "/W-G.jpeg",
      demo: "https://sajaraed.github.io/glass-weather-dashboard/",
      github: "https://github.com/sajaraed/glass-weather-dashboard",
    },
    {
      title: "Coffee & Desserts Store App",
      desc: {
        en: "An integrated e-commerce app built with React.js featuring interactive shopping cart and product filtering.",
        ar: "تطبيق متجر إلكتروني متكامل للقهوة والحلويات باستخدام React.js وسلة تسوق تفاعلية.",
      },
      tech: ["React.js", "Tailwind CSS", "JavaScript"],
      image: "/caffee.jpeg",
      demo: "https://sajaraed.github.io/coffee-app/",
      github: "https://github.com/sajaraed/coffee-app",
    },
    {
      title: "BS Luxury Hotel Website",
      desc: {
        en: "An interactive luxury hotel website featuring high responsiveness and smooth scroll animations.",
        ar: "موقع فندق فاخر تفاعلي بتصميم عالي التجاوب مع مؤثرات حركية سلسة.",
      },
      tech: ["React.js", "TypeScript", "Tailwind CSS"],
      image: "/BS.jpeg",
      demo: "https://sajaraed.github.io/hotel-bs/",
      github: "https://github.com/sajaraed/hotel-bs",
    },
    {
      title: "Interactive Notes App",
      desc: {
        en: "A task and note management app using Masonry Grid layout with filtering and local storage.",
        ar: "تطبيق لإدارة الملاحظات والمهام بأسلوب Masonry Grid مع خيارات الفلترة والتخزين المحلي.",
      },
      tech: ["HTML5", "CSS3", "JavaScript"],
      image: "/Notes.jpeg",
      demo: "https://sajaraed.github.io/notes-app/",
      github: "https://github.com/sajaraed/notes-app",
    },
    {
      title: "Digital Wedding Invitation",
      desc: {
        en: "An elegant and interactive digital wedding invitation card built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion, featuring smooth envelope-opening animations and RSVP.",
        ar: "بطاقة دعوة زفاف رقمية أنيقة وتفاعلية باستخدام React وTypeScript، مع حركات فتح الظرف وخاصية تأكيد الحضور.",
      },
      tech: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      image: "/Wedding.jpeg",
      demo: "https://sajaraed.github.io/wedding-invitation-card/",
      github: "https://github.com/sajaraed/wedding-invitation-card",
    },
  ];

  const sectionCls =
    "max-w-7xl mx-auto px-3 sm:px-6 py-12 sm:py-20 relative z-10 scroll-mt-20 sm:scroll-mt-24";

  const pillCls =
    "inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono uppercase tracking-wider bg-slate-900 border border-slate-800 text-cyan-400";

  const cardGradient =
    "bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-[#0b0e14]";

  return (
    <div
      className="bg-[#090a0f] text-slate-100 min-h-screen selection:bg-cyan-500 selection:text-white font-sans overflow-x-hidden relative"
      dir={isAr ? "rtl" : "ltr"}
    >
      <style jsx global>{`
        @keyframes reveal-entrance {
          from {
            opacity: 0;
            transform: translate3d(0, 26px, 0) scale(.99);
            filter: blur(3px);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
            filter: blur(0);
          }
        }
        .reveal-shell {
          opacity: 1;
          transform: none;
          filter: none;
        }
        .reveal-shell.reveal-entered {
          animation: reveal-entrance .85s cubic-bezier(.22, 1, .36, 1) both;
        }
        @keyframes ambient-drift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(22px, -28px, 0) scale(1.08); }
        }
        @keyframes soft-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes line-scan {
          0% { transform: translateX(-120%); opacity: 0; }
          20% { opacity: .7; }
          80% { opacity: .7; }
          100% { transform: translateX(120%); opacity: 0; }
        }
        .ambient-orb { animation: ambient-drift 14s ease-in-out infinite; will-change: transform; }
        .ambient-orb-slow { animation: ambient-drift 19s ease-in-out infinite reverse; will-change: transform; }
        .float-visual { animation: soft-float 6s ease-in-out infinite; }
        .gradient-heading {
          background-size: 200% 200%;
          animation: gradient-shift 7s ease infinite;
        }
        .motion-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          transition: transform .45s cubic-bezier(.2,.8,.2,1), border-color .35s ease, box-shadow .45s ease, background-color .35s ease;
        }
        .motion-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: 0;
          background: radial-gradient(circle at 50% 0%, rgba(34,211,238,.12), transparent 65%);
          transition: opacity .45s ease;
          pointer-events: none;
        }
        .motion-card:hover {
          transform: translateY(-7px);
          border-color: rgba(34,211,238,.42);
          box-shadow: 0 22px 60px rgba(8,145,178,.10);
        }
        .motion-card:hover::before { opacity: 1; }
        .shine-button { position: relative; isolation: isolate; overflow: hidden; }
        .shine-button::after {
          content: "";
          position: absolute;
          inset: 0 auto 0 0;
          width: 45%;
          background: linear-gradient(100deg, transparent, rgba(255,255,255,.22), transparent);
          transform: translateX(-140%) skewX(-18deg);
          transition: transform .7s ease;
          pointer-events: none;
        }
        .shine-button:hover::after { transform: translateX(320%) skewX(-18deg); }
        .hero-glow { filter: blur(55px); opacity: .24; animation: ambient-drift 12s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
          .reveal-shell,
          .reveal-shell.reveal-entered {
            opacity: 1 !important;
            transform: none !important;
            filter: none !important;
            animation: none !important;
          }
        }
      `}</style>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d15_1px,transparent_1px),linear-gradient(to_bottom,#1f293d15_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ambient-orb absolute -top-40 -left-32 h-[26rem] w-[26rem] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="ambient-orb-slow absolute top-[34rem] -right-40 h-[30rem] w-[30rem] rounded-full bg-blue-600/10 blur-3xl" />
        <div className="ambient-orb absolute bottom-20 left-[28%] h-72 w-72 rounded-full bg-indigo-600/10 blur-3xl" />
      </div>

      {/* DEVELOPED NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#090a0f]/90 backdrop-blur-md border-b border-slate-800/80 py-3 sm:py-4 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            : "bg-transparent border-b border-transparent py-5 sm:py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a
            href="#about-hero"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group relative"
            onClick={() => setMenuOpen(false)}
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-cyan-400 via-cyan-500 to-blue-600 flex items-center justify-center font-black text-base sm:text-lg shadow-lg shadow-cyan-500/20 text-white transition-transform duration-300 group-hover:scale-105">
              S
            </div>
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white transition-colors duration-300">
              Saja<span className="text-cyan-400 transition-all duration-300 group-hover:text-cyan-300">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm text-slate-400 font-medium bg-slate-950/40 p-1.5 rounded-full border border-slate-800/60 backdrop-blur-sm">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-4 py-2 rounded-full transition-all duration-300 font-medium ${
                    isActive
                      ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 shadow-[inset_0_1px_1px_rgba(34,211,238,0.15)]"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/40"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-1 bg-cyan-400 rounded-full blur-[1px] shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(isAr ? "en" : "ar")}
              aria-label="Switch language"
              className="px-3 py-1.5 rounded-xl border border-slate-800 bg-slate-900/80 text-cyan-400 text-xs font-bold hover:border-cyan-500/50 hover:bg-slate-900/90 hover:text-cyan-300 transition-all cursor-pointer flex items-center gap-1.5 shadow-sm active:scale-95"
            >
              <span className="text-sm">🌐</span>
              <span>{isAr ? "EN" : "العربية"}</span>
            </button>

            {/* Let's Talk CTA */}
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-xs font-bold text-white shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden group"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[line-scan_1.5s_infinite]" />
              {currentT.letstalk}
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={currentT.menu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden w-10 h-10 rounded-xl border border-slate-800 bg-slate-900/80 flex flex-col items-center justify-center gap-[5px] cursor-pointer hover:border-cyan-500/50 hover:bg-slate-900 transition-all active:scale-95 z-50 relative"
            >
              <span
                className={`block w-5 h-0.5 bg-slate-200 rounded transition-all duration-300 origin-center ${
                  menuOpen ? "rotate-45 translate-y-[3.5px] bg-cyan-400" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-slate-200 rounded transition-all duration-300 ${
                  menuOpen ? "opacity-0 scale-x-0" : "opacity-100"
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-slate-200 rounded transition-all duration-300 origin-center ${
                  menuOpen ? "-rotate-45 -translate-y-[3.5px] bg-cyan-400" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          className={`lg:hidden fixed top-[64px] sm:top-[76px] left-4 right-4 z-40 overflow-hidden transition-all duration-300 ease-out bg-[#090a0f]/95 border border-slate-800/80 rounded-2xl backdrop-blur-xl shadow-2xl ${
            menuOpen
              ? "opacity-100 translate-y-0 max-h-[32rem] py-4 px-3"
              : "opacity-0 -translate-y-4 max-h-0 pointer-events-none"
          }`}
        >
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-semibold shadow-[inset_0_1px_2px_rgba(34,211,238,0.1)]"
                      : "text-slate-300 hover:bg-slate-900/60 hover:text-cyan-400 border border-transparent"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isAr ? "ml-2.5" : "mr-2.5"} transition-all ${isActive ? "bg-cyan-400 scale-125" : "bg-transparent"}`} />
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="sm:hidden mt-3 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-bold text-center shadow-lg shadow-cyan-500/10 active:scale-98"
            >
              {currentT.letstalk}
            </a>
          </nav>
        </div>
      </header>

      <section
        id="about-hero"
        className="max-w-7xl mx-auto px-3 sm:px-6 pt-24 sm:pt-36 pb-10 sm:pb-20 flex flex-row items-center justify-between gap-3 sm:gap-10 lg:gap-16 relative z-10"
      >
        <Reveal className="w-7/12">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-3 sm:mb-8">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-400 animate-pulse shrink-0" />
            <span>{currentT.badge}</span>
          </div>

          <h1 className="text-[1.7rem] min-[400px]:text-3xl sm:text-6xl lg:text-7xl font-extrabold mb-3 sm:mb-6 leading-[1.1] tracking-tight">
            {currentT.greeting}
            <br />
            <span className="gradient-heading bg-gradient-to-r from-cyan-300 via-teal-300 to-blue-500 bg-clip-text text-transparent">
              {currentT.roleLine1}
            </span>
            <br />
            <span className="text-slate-200">{currentT.roleLine2}</span>
            <br />
            <span className="text-slate-400 text-lg min-[400px]:text-xl sm:text-4xl lg:text-5xl">
              {currentT.roleLine3}
            </span>
          </h1>

          <p className="text-slate-400 text-[11px] min-[400px]:text-xs sm:text-lg mb-5 sm:mb-10 max-w-xl leading-relaxed">
            {currentT.bio}
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-4">
            <a
              href="#projects"
              className="shine-button px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-cyan-500/20 hover:-translate-y-1 hover:shadow-cyan-500/30 transition-all duration-300 text-center"
            >
              {currentT.viewProjects}
            </a>
            <a
              href="/SajaAlwahedi_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="SajaAlwahedi_CV.pdf"
              className="px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-xl border border-slate-800 bg-slate-900/50 text-slate-300 font-semibold text-xs sm:text-sm hover:-translate-y-1 hover:border-cyan-400/60 hover:bg-slate-900 transition-all duration-300 text-center"
            >
              {currentT.downloadCv}
            </a>
          </div>
        </Reveal>

        <Reveal className="w-5/12 flex justify-center" delay={150}>
          <div className="float-visual relative group w-full max-w-[280px] sm:max-w-sm">
            <div className="absolute -inset-1.5 sm:-inset-2 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-[1.5rem] sm:rounded-[2.5rem] blur-xl opacity-30 group-hover:opacity-60 transition duration-500" />
            <div className="relative w-full h-56 min-[400px]:h-64 sm:h-96 rounded-2xl sm:rounded-[2rem] border border-slate-800 bg-gradient-to-b from-slate-900 to-[#0b0e14] overflow-hidden p-1.5 sm:p-3 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/me.png"
                alt="Saja Alwahedi"
                className="w-full h-full object-cover object-top rounded-xl sm:rounded-2xl"
              />
            </div>
          </div>
        </Reveal>
      </section>

      <section id="about-section" className={sectionCls}>
        <Reveal className="mb-5 sm:mb-6">
          <div className={pillCls}>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            {currentT.aboutTag}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-7">
            <h2 className="text-2xl sm:text-5xl font-extrabold tracking-tight mb-5 sm:mb-8 leading-[1.2]">
              {currentT.aboutTitle}
            </h2>
            <p className="text-slate-300 text-sm sm:text-lg mb-4 sm:mb-6 leading-relaxed">
              {currentT.aboutDesc1}
            </p>
            <p className="text-slate-400 text-xs sm:text-base mb-6 sm:mb-10 leading-relaxed">
              {currentT.aboutDesc2}
            </p>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] sm:text-xs font-medium text-slate-300">
                {currentT.pillStudent}
              </span>
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] sm:text-xs font-medium text-slate-300">
                {currentT.pillDev}
              </span>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={150}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {currentT.stats.map((s, i) => {
                const isLong = s.value.length > 4;
                return (
                  <div
                    key={i}
                    className="motion-card p-4 sm:p-7 rounded-2xl sm:rounded-3xl border border-slate-800/80 bg-slate-900/40 flex flex-col justify-between h-32 sm:h-48"
                  >
                    <span className="text-cyan-400 text-sm sm:text-lg">❖</span>
                    <div>
                      <div
                        className={`font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-1 ${
                          isLong
                            ? "text-lg sm:text-3xl"
                            : "text-2xl sm:text-4xl"
                        }`}
                      >
                        {s.value}
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-400 font-medium">
                        {s.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="skills" className={sectionCls}>
        <Reveal className="mb-6 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-2 sm:mb-3 tracking-tight">
            {currentT.toolkitTitle}
          </h2>
          <p className="text-slate-400 text-xs sm:text-base">
            {currentT.toolkitSub}
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-8 items-stretch">
          {skillCards.map((card, idx) => (
            <Reveal key={idx} className="h-full" delay={(idx % 2) * 120}>
              {(visible) => (
                <div className="motion-card h-full p-3 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-800/80 bg-slate-900/40 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 sm:mb-8 pb-3 sm:pb-4 border-b border-slate-800/80">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <div className="w-7 h-7 sm:w-10 sm:h-10 shrink-0 rounded-lg sm:rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xs sm:text-base">
                        ❖
                      </div>
                      <h3 className="font-bold text-xs sm:text-lg text-slate-100 leading-tight">
                        {card.title[lang]}
                      </h3>
                    </div>
                    <span className="self-start sm:self-auto text-[10px] sm:text-xs font-mono text-slate-400 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-slate-800/60 border border-slate-700/50 whitespace-nowrap">
                      {card.skills.length} {currentT.skillsWord}
                    </span>
                  </div>

                  <div className="space-y-3 sm:space-y-5">
                    {card.skills.map((skill, sIdx) => {
                      const c = levelColors(skill.level);
                      return (
                        <div key={sIdx}>
                          <div className="flex justify-between gap-1 text-[11px] sm:text-sm mb-1 sm:mb-2">
                            <span className="text-slate-300 font-medium">
                              {skill.name}
                            </span>
                            <span
                              className={`font-mono font-bold text-[10px] sm:text-xs ${c.text}`}
                              dir="ltr"
                            >
                              {skill.level}%
                            </span>
                          </div>
                          <div className="w-full bg-slate-800/60 h-1.5 sm:h-2 rounded-full overflow-hidden p-0.5 border border-slate-800">
                            <div
                              className={`bg-gradient-to-r ${c.bar} h-full rounded-full transition-[width] duration-1000 ease-out motion-reduce:transition-none`}
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section id="experience" className={sectionCls}>
        <Reveal className="mb-6 sm:mb-12">
          <h2 className="text-xl sm:text-3xl font-bold mb-2 sm:mb-3 tracking-tight">
            {currentT.trackTitle}
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            {currentT.trackSub}
          </p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 items-stretch">
          {currentT.experiences.map((exp, i) => (
            <Reveal key={i} className="h-full" delay={i * 120}>
              <div
                className={`motion-card h-full p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-800/80 ${cardGradient} shadow-2xl flex flex-col gap-3 sm:gap-4`}
              >
                <div>
                  <div className={`${pillCls} mb-2 sm:mb-3`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    {exp.tag}
                  </div>
                  <h3 className="text-sm sm:text-lg font-extrabold mb-1 tracking-tight text-white leading-snug">
                    {exp.title}
                  </h3>
                  <p className="text-cyan-400 text-[11px] sm:text-xs font-semibold">
                    {exp.org}
                  </p>
                </div>
                <ul className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3 list-disc ps-4 marker:text-cyan-500">
                  {exp.points.map((p, pi) => (
                    <li key={pi}>{p}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal
            id="education"
            className="h-full scroll-mt-24 col-span-2 lg:col-span-1"
            delay={240}
          >
            <div
              className={`motion-card h-full p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-800/80 ${cardGradient} shadow-2xl flex flex-col gap-3 sm:gap-4`}
            >
              <div>
                <div className={`${pillCls} mb-2 sm:mb-3`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  {currentT.eduTag}
                </div>
                <h3 className="text-sm sm:text-lg font-extrabold mb-1 tracking-tight text-white">
                  {currentT.eduTitle}
                </h3>
                <p className="text-cyan-400 text-[11px] sm:text-xs font-semibold">
                  {currentT.universityName}
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-3 mt-auto">
                <p className="text-xs text-slate-300 mb-3">
                  {currentT.degreeName}
                </p>
                <div className="p-3 rounded-xl border border-slate-800/60 bg-slate-950/40 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">
                    {currentT.gradeLabel}
                  </span>
                  <span className="font-bold text-emerald-400 text-xs">
                    {currentT.gradeValue}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="projects" className={sectionCls}>
        <Reveal className="mb-6 sm:mb-12">
          <h2 className="text-xl sm:text-3xl font-bold mb-2 sm:mb-3 tracking-tight">
            {currentT.projectsTitle}
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            {currentT.projectsSub}
          </p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {projects.map((project, idx) => (
            <Reveal key={idx} className="h-full" delay={(idx % 3) * 120}>
              <div className="motion-card h-full p-3 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-slate-800/80 bg-slate-900/40 flex flex-col justify-between group">
                <div>
                  <div className="h-20 sm:h-40 lg:h-44 rounded-xl sm:rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800/60 mb-3 sm:mb-6 overflow-hidden group-hover:border-cyan-500/30 transition-colors">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="text-xs sm:text-lg font-bold mb-1.5 sm:mb-2 text-cyan-400 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-[11px] sm:text-sm mb-3 sm:mb-6 leading-relaxed">
                    {project.desc[lang]}
                  </p>
                  <div className="flex flex-wrap gap-1 sm:gap-2 mb-4 sm:mb-8" dir="ltr">
                    {project.tech.map((techItem, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] sm:text-[11px] px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-slate-800/80">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="shine-button flex-1 py-2 sm:py-2.5 px-2 rounded-lg sm:rounded-xl bg-cyan-500 hover:bg-cyan-600 hover:-translate-y-0.5 text-white text-[11px] sm:text-xs font-semibold text-center transition-all shadow-lg shadow-cyan-500/20"
                  >
                    {currentT.liveDemo} 🚀
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 sm:py-2.5 px-2 rounded-lg sm:rounded-xl border border-slate-800 bg-slate-900 hover:-translate-y-0.5 hover:border-cyan-400 hover:text-white text-slate-300 text-[11px] sm:text-xs font-semibold text-center transition-all"
                  >
                    {currentT.github} 💻
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION: CONTACT */}
      <section id="contact" className={sectionCls}>
        <Reveal>
          <div className="motion-card p-6 sm:p-12 rounded-3xl border border-slate-800/80 bg-slate-900/30 backdrop-blur-md">
            <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
              <div className={`${pillCls} mb-3 sm:mb-4`}>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                {isAr ? "تواصل مباشر" : "Get in touch"}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold mb-3 tracking-tight">
                {currentT.letBuild}
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
                {currentT.letBuildSub}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* بطاقة قنوات التواصل الأساسية */}
              <div className="p-5 sm:p-7 rounded-2xl border border-slate-800/80 bg-slate-950/40 flex flex-col justify-between gap-6 hover:border-cyan-500/30 transition-all duration-300">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <span className="text-cyan-400 text-lg">⚡</span>
                    {isAr ? "تواصل فوري ومباشر" : "Direct Channels"}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                    {isAr
                      ? "اضغط على أي وسيلة للتحدث معي مباشرة وبدء النقاش حول مشروعك."
                      : "Click any channel below to reach out instantly and discuss your next idea."}
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href="https://wa.me/970568978513"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 hover:border-emerald-500/40 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                        </svg>
                      </span>
                      <div className="text-left" dir="ltr">
                        <div className="text-xs font-bold text-emerald-400">WhatsApp</div>
                        <div className="text-xs text-slate-400">+970 56 897 8513</div>
                      </div>
                    </div>
                    <span className="text-xs text-slate-500 group-hover:text-emerald-400 transition-colors">➔</span>
                  </a>

                  <a
                    href="mailto:sajaraed302@gmail.com"
                    className="flex items-center justify-between p-3.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500/10 hover:border-cyan-500/40 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
                        ✉️
                      </span>
                      <div className="text-left" dir="ltr">
                        <div className="text-xs font-bold text-cyan-400">Email</div>
                        <div className="text-xs text-slate-400">sajaraed302@gmail.com</div>
                      </div>
                    </div>
                    <span className="text-xs text-slate-500 group-hover:text-cyan-400 transition-colors">➔</span>
                  </a>

                  <div className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-800/60 bg-slate-900/20">
                    <span className="p-2 rounded-lg bg-slate-800 text-slate-400 shrink-0">
                      📍
                    </span>
                    <div className="text-xs">
                      <div className="font-bold text-slate-300">{isAr ? "الموقع" : "Location"}</div>
                      <div className="text-slate-400">{isAr ? "غزة، فلسطين" : "Gaza, Palestine"}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* بطاقة منصات التواصل الاجتماعي والمهنية */}
              <div className="p-5 sm:p-7 rounded-2xl border border-slate-800/80 bg-slate-950/40 flex flex-col justify-between gap-6 hover:border-cyan-500/30 transition-all duration-300">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <span className="text-cyan-400 text-lg">🌐</span>
                    {isAr ? "تابع أعمالي وتواصل معي" : "Social & Professional"}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                    {isAr
                      ? "تابع آخر المشاريع والتحديثات اليومية عبر منصات التواصل الاجتماعي."
                      : "Check out my daily updates, design work, and network with me on social platforms."}
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href="https://www.instagram.com/saja_webstudio?utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl border border-pink-500/20 bg-pink-500/5 hover:bg-pink-500/10 hover:border-pink-500/40 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="p-2 rounded-lg bg-pink-500/10 text-pink-400 shrink-0">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                      </span>
                      <div className="text-left" dir="ltr">
                        <div className="text-xs font-bold text-pink-400">Instagram</div>
                        <div className="text-xs text-slate-400">@saja_webstudio</div>
                      </div>
                    </div>
                    <span className="text-xs text-slate-500 group-hover:text-pink-400 transition-colors">➔</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/saja-alwahedi-558b05353"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 hover:border-blue-500/40 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect width="4" height="12" x="2" y="9" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                      </span>
                      <div className="text-left" dir="ltr">
                        <div className="text-xs font-bold text-blue-400">LinkedIn</div>
                        <div className="text-xs text-slate-400">Saja Alwahedi</div>
                      </div>
                    </div>
                    <span className="text-xs text-slate-500 group-hover:text-blue-400 transition-colors">➔</span>
                  </a>

                  <a
                    href="https://www.facebook.com/profile.php?id=61596310973951&mibextid=wwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10 hover:border-indigo-500/40 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                      </span>
                      <div className="text-left" dir="ltr">
                        <div className="text-xs font-bold text-indigo-400">Facebook</div>
                        <div className="text-xs text-slate-400"> Saja Web Studio</div>
                      </div>
                    </div>
                    <span className="text-xs text-slate-500 group-hover:text-indigo-400 transition-colors">➔</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-10 border-t border-slate-800/80 text-center text-[11px] sm:text-xs text-slate-500 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <a
            href="https://www.instagram.com/saja_webstudio?utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:-translate-y-0.5 transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>

          <a
            href="https://wa.me/970568978513"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
            className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:-translate-y-0.5 transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
              <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/saja-alwahedi-558b05353"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:-translate-y-0.5 transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        </div>

        <p>{currentT.footer}</p>
      </footer>

      {/* SCROLL TO TOP BUTTON */}
      <button
        onClick={scrollToTop}
        aria-label={currentT.scrollTopTitle}
        title={currentT.scrollTopTitle}
        className={`fixed bottom-6 ${
          isAr ? "left-6" : "right-6"
        } z-50 p-3 sm:p-3.5 rounded-full bg-cyan-500/90 text-white shadow-lg shadow-cyan-500/30 hover:bg-cyan-400 hover:shadow-cyan-500/50 backdrop-blur-sm border border-cyan-400/20 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 active:scale-95 cursor-pointer ${
          showScrollTop
            ? "opacity-100 translate-y-0 pointer-events-auto scale-100"
            : "opacity-0 translate-y-4 pointer-events-none scale-75"
        }`}
      >
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 15.75l7.5-7.5 7.5 7.5"
          />
        </svg>
      </button>
    </div>
  );
}
