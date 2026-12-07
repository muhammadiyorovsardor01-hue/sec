(() => {
  'use strict';

  let currentLang = 'uz';
  let activeBlueprint = 'arch';

  // --- 1. Complete UZ / EN i18n Dictionary ---
  const I18N = {
    uz: {
      'nav.about': 'Haqimda',
      'nav.projects': 'Loyihalar',
      'nav.terminal': 'AI Shell',
      'nav.process': 'Jarayon',
      'nav.contact': 'Aloqa',
      'hero.badge': 'AI Loyihalar va Hamkorlik uchun ochiq',
      'hero.headline': 'AI TIZIMLAR VA MAHSULOT MUHANDISI',
      'hero.sub':
        "Men shunchaki prompt yozmayman — sun'iy intellekt orkestratsiyasi, toza arxitektura va zamonaviy texnologiyalar orqali Web, Android hamda Windows uchun real ishlaydigan mahsulotlar yarataman.",
      'hero.ctaProjects': "Loyihalarni ko'rish",
      'hero.ctaShell': 'AI Shell-ni ishga tushirish',
      'hero.tb1': '4+ SHIPPED APPS',
      'common.copy': 'Nusxalash',
      'about.tag': '01 // ENGINEERING DNA',
      'about.title': "G'oyadan tayyor mahsulotgacha — tez va tizimli",
      'about.card1Kicker': 'YONDASHUV VA FALSAFA',
      'about.card1Title': "AI — shunchaki chat emas, to'liq ishlab chiqarish kuchaytirgichi",
      'about.card1Text1':
        "Ko'pchilik sun'iy intellektdan oddiy savol-javob uchun foydalanadi. Men esa AI modellarini mahsulot arxitekturasiga integratsiya qilaman: adaptiv imtihon tizimlari, real-vaqt ovoz va insho baholash quvurlari, kross-platforma tarmoq klientlari va avtonom CI/CD oqimlari shular jumlasidan.",
      'about.card1Text2':
        "Har bir loyiha — foydalanuvchi muammosini aniq hal qiladigan, tezkor va barqaror ishlaydigan real tizim.",
      'about.card2Kicker': "ASOSIY KO'RSATKICHLAR",
      'about.m1': 'Real Mahsulotlar',
      'about.m2': 'AI Imtihon Moduli',
      'about.m3': 'Platforma (Web/And/Win)',
      'about.m4': "Natijaga Yo'nalganlik",
      'about.card3Kicker': 'TEXNIK PROFIL RADARI',
      'about.card4Kicker': 'JONLI TELEMETRIYA VA STEK',
      'about.toolkitLabel': 'ASOSIY AI & MUHANDISLIK VOSITALARI',
      'projects.tag': '02 // SHIPPED PRODUCTS',
      'projects.title': 'Ishlab chiqarilgan real loyihalar',
      'projects.sub':
        "Har bir kartani bosing — arxitektura, texnik yechimlar va jonli GitHub havolalarini ko'rasiz.",
      'proj.det.cat': 'AI EDTECH SIMULATOR',
      'proj.det.short':
        "13 turdagi Duolingo English Test topshiriqlari, adaptiv qiyinlik va Gemini AI orqali real ovoz hamda insho baholash tizimi.",
      'proj.zed.cat': 'CROSS-PLATFORM NETWORKING',
      'proj.zed.short':
        "Windows va Android uchun VLESS/REALITY VPN mijozi: Sing-box, Xray-core, tizimli TUN rejimi va .uz saytlar uchun aqlli bypass.",
      'proj.cn.cat': 'PWA & GOOGLE PLAY RELEASE',
      'proj.cn.short':
        "HSK 1–5 xitoy tili platformasi: flechkartalar, nutq mashqlari, ieroglif yozish va Firebase bulutli sinxronizatsiyasi.",
      'proj.gym.cat': 'TYPESCRIPT + VITE PWA',
      'proj.gym.short':
        "Zalda mashqlar, shaxsiy rekordlar (PR), avtomatik dam olish taymeri va YouTube texnika qo'llanmalarini boshqaruvchi PWA.",
      'shell.tag': '03 // INTERACTIVE AI SHELL',
      'shell.title': 'Terminal va Senior Prompt Arxitekturasi',
      'shell.paKicker': 'PROMPT ARCHITECT BLUEPRINTS',
      'shell.tab1': 'Arxitektura',
      'shell.tab2': 'Gemini Eval',
      'shell.tab3': 'Tezkor MVP',
      'process.tag': '04 // ARCHITECTURE FLOW',
      'process.title': 'Men qanday ishlayman?',
      'process.s1t': 'Tahlil & Arxitektura',
      'process.s1d':
        "Muammo mohiyati, foydalanuvchi oqimi va eng maqbul texnik stekni boshidanoq aniq belgilab olaman.",
      'process.s2t': 'AI Orkestratsiya',
      'process.s2d':
        "Gemini, Claude va tuzilgan tizimli promptlar orqali kod, UX va mantiqni bir necha barobar tezroq quraman.",
      'process.s3t': 'Real Mahsulot & CI/CD',
      'process.s3d':
        "Web, Android APK yoki Windows buildlarigacha yetkazib, GitHub Actions bilan avtomatik deploy qilaman.",
      'process.s4t': 'Optimallashtirish',
      'process.s4d':
        "Tezlik, xavfsizlik, xatolar nazorati va foydalanuvchi tajribasini doimiy o'lchab sayqallayman.",
      'contact.tag': '05 // INITIATE COLLABORATION',
      'contact.title': 'Birga navbatdagi kuchli mahsulotni quramizmi?',
      'contact.sub':
        "AI loyiha, veb-ilova, avtomatlashtirish yoki texnik hamkorlik bo'yicha to'g'ridan-to'g'ri bog'laning.",
      'contact.formTitle': 'Tezkor xabar tayyorlash',
      'contact.nameLbl': 'Ismingiz',
      'contact.msgLbl': "G'oya yoki taklifingiz",
      'contact.sendTg': 'Telegramda ochish ↗',
      'contact.copyMsg': 'Matnni nusxalash',
      'footer.top': 'Tepaga ↑',
      'modal.challenge': 'Muammo va Maqsad',
      'modal.arch': 'AI & Texnik Arxitektura',
      'modal.highlights': 'Asosiy Imkoniyatlar'
    },
    en: {
      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.terminal': 'AI Shell',
      'nav.process': 'Process',
      'nav.contact': 'Contact',
      'hero.badge': 'Open for AI Projects & Engineering',
      'hero.headline': 'AI SYSTEMS & PRODUCT ENGINEER',
      'hero.sub':
        "I don't just write prompts — I combine AI orchestration, clean system architecture, and modern tooling to ship real-world products across Web, Android, and Windows.",
      'hero.ctaProjects': 'Explore Projects',
      'hero.ctaShell': 'Launch AI Shell',
      'hero.tb1': '4+ SHIPPED APPS',
      'common.copy': 'Copy',
      'about.tag': '01 // ENGINEERING DNA',
      'about.title': 'From concept to shipped software — fast and systematic',
      'about.card1Kicker': 'PHILOSOPHY & APPROACH',
      'about.card1Title': 'AI is not just a chatbox — it is a production force multiplier',
      'about.card1Text1':
        'Most people treat AI as a Q&A toy. I engineer AI into real product pipelines: adaptive exam simulators, live speech & essay grading with Gemini, cross-platform network clients, and automated CI/CD releases.',
      'about.card1Text2':
        'Every project is built to solve an actual user problem with speed, polish, and reliability.',
      'about.card2Kicker': 'CORE METRICS',
      'about.m1': 'Shipped Products',
      'about.m2': 'AI Exam Modules',
      'about.m3': 'Platforms (Web/And/Win)',
      'about.m4': 'Execution Focus',
      'about.card3Kicker': 'CAPABILITY RADAR',
      'about.card4Kicker': 'LIVE TELEMETRY & STACK',
      'about.toolkitLabel': 'CORE AI & ENGINEERING TOOLKIT',
      'projects.tag': '02 // SHIPPED PRODUCTS',
      'projects.title': 'Production Projects & Systems',
      'projects.sub':
        'Click any product card to inspect its architecture, AI pipeline, and live GitHub repository.',
      'proj.det.cat': 'AI EDTECH SIMULATOR',
      'proj.det.short':
        '13 Duolingo English Test task types with adaptive difficulty and real-time Gemini AI speaking & essay evaluation.',
      'proj.zed.cat': 'CROSS-PLATFORM NETWORKING',
      'proj.zed.short':
        'VLESS/REALITY VPN client for Windows & Android powered by Sing-box, Xray-core, TUN mode, and smart .uz bypass.',
      'proj.cn.cat': 'PWA & GOOGLE PLAY RELEASE',
      'proj.cn.short':
        'HSK 1–5 Chinese learning platform featuring flashcards, speaking drills, Hanzi stroke practice, and Firebase sync.',
      'proj.gym.cat': 'TYPESCRIPT + VITE PWA',
      'proj.gym.short':
        'Offline-first gym & PR tracker with automatic rest timers, lifting cues, and embedded YouTube technique guides.',
      'shell.tag': '03 // INTERACTIVE AI SHELL',
      'shell.title': 'Live Terminal & Senior Prompt Architecture',
      'shell.paKicker': 'PROMPT ARCHITECT BLUEPRINTS',
      'shell.tab1': 'Architecture',
      'shell.tab2': 'Gemini Eval',
      'shell.tab3': 'Rapid MVP',
      'process.tag': '04 // ARCHITECTURE FLOW',
      'process.title': 'How I Build',
      'process.s1t': 'Discovery & Architecture',
      'process.s1d':
        'Define the core problem, user flow, and leanest technical stack before writing the first line of code.',
      'process.s2t': 'AI Orchestration',
      'process.s2d':
        'Use Gemini, Claude, and structured system prompts to multiply engineering velocity across UI, logic, and edge cases.',
      'process.s3t': 'Ship Multi-Platform',
      'process.s3d':
        'Deliver production Web PWAs, signed Android APKs, and Windows builds with automated GitHub Actions pipelines.',
      'process.s4t': 'Telemetry & Polish',
      'process.s4d':
        'Continuously refine latency, security, offline resilience, and tactile user experience.',
      'contact.tag': '05 // INITIATE COLLABORATION',
      'contact.title': "Let's build your next high-impact product",
      'contact.sub':
        'Reach out directly for AI integrations, custom web apps, workflow automation, or engineering collaboration.',
      'contact.formTitle': 'Quick Message Composer',
      'contact.nameLbl': 'Your Name',
      'contact.msgLbl': 'Project or Idea',
      'contact.sendTg': 'Open in Telegram ↗',
      'contact.copyMsg': 'Copy Message',
      'footer.top': 'Back to Top ↑',
      'modal.challenge': 'Challenge & Goal',
      'modal.arch': 'AI & Technical Architecture',
      'modal.highlights': 'Key Capabilities'
    }
  };

  // --- 2. Real Shipped Projects Case Study Data ---
  const PROJECTS = {
    det: {
      cat: { uz: 'AI EDTECH SIMULATOR', en: 'AI EDTECH SIMULATOR' },
      title: 'DET Prep Studio',
      summary: {
        uz: "Duolingo English Test (DET) ga tayyorlanish uchun Gemini 2.5 Flash asosidagi adaptiv imtihon simulyatori.",
        en: 'Adaptive Duolingo English Test (DET) mock simulator powered by Google Gemini 2.5 Flash.'
      },
      challenge: {
        uz: "Abituriyentlar uchun qimmat rasmiy sinov testlariga teng keladigan, speaking va writing javoblarini real mezonlar asosida baholaydigan platforma yaratish.",
        en: 'Give test-takers a realistic, affordable simulator capable of grading live speaking audio and essays against real scoring rubrics.'
      },
      arch: {
        uz: "Browser mikrofonidan audio yozib olish, Gemini 2.5 Flash / Flash-Lite API orqali multimodal baholash, 10–160 ballik CEFR/IELTS hisoboti va lokal xotira xavfsizligi.",
        en: 'Browser audio capture piped to Gemini 2.5 Flash / Flash-Lite for multimodal grading, adaptive item routing, and 10–160 CEFR/IELTS scoring.'
      },
      highlights: {
        uz: [
          'Express (~15 daq) va Full (~45 daq) adaptiv imtihon rejimlari',
          'Barcha 13 ta rasmiy DET topshiriq turlari',
          'Gemini AI orqali cheksiz yangi savollar generatsiyasi',
          'Ikki tilli interfeys (UZ / EN) va Xatolar banki'
        ],
        en: [
          'Express (~15 min) & Full (~45 min) adaptive exam modes',
          'All 13 official DET task types implemented',
          'Unlimited adaptive question generation via Gemini AI',
          'Bilingual UI (UZ / EN) and Flashcard Mistake Bank'
        ]
      },
      stack: ['Google Gemini 2.5', 'JavaScript', 'Web Audio API', 'Vercel', 'LocalStorage'],
      links: [
        {
          label: { uz: 'GitHub Repozitoriy ↗', en: 'GitHub Repository ↗' },
          url: 'https://github.com/muhammadiyorovsardor01-hue/duolingo-prep',
          primary: true
        }
      ]
    },
    zedray: {
      cat: { uz: 'CROSS-PLATFORM NETWORKING', en: 'CROSS-PLATFORM NETWORKING' },
      title: 'ZedRay PRO',
      summary: {
        uz: "Windows va Android uchun VLESS (REALITY, WS+TLS, gRPC) protokollarida ishlovchi tizimli VPN mijozi.",
        en: 'Cross-platform VLESS (REALITY, WS+TLS, gRPC) VPN client for Windows & Android with native TUN routing.'
      },
      challenge: {
        uz: "Oddiy foydalanuvchilar uchun murakkab proxy sozlamalarini 1-bosishda ishlaydigan, mahalliy (.uz) saytlarni sekinlashtirmaydigan barqaror ilovaga aylantirish.",
        en: 'Wrap complex Xray/Sing-box routing into a 1-click native client while keeping local .uz traffic fast via smart bypass.'
      },
      arch: {
        uz: "Windowsda C# + Sing-box/Xray-core + WinTun (MTU 9000); Androidda VpnService + JNI (`libhev-socks5-tunnel.so`) hamda GitHub Actions orqali avtomatik imzolangan APK build.",
        en: 'Windows C# shell driving Sing-box/Xray-core & WinTun; Android VpnService + NDK JNI tunnel compiled and signed via GitHub Actions CI.'
      },
      highlights: {
        uz: [
          'Android tizimli VPN (VpnService + Quick Settings Tile)',
          'Mahalliy (.uz) saytlar uchun Smart Bypass marshrutlash',
          'SHA-256 tekshiruvi bilan ilova ichidan avto-yangilanish',
          'GitHub Pages PWA boshqaruv paneli'
        ],
        en: [
          'Native Android VpnService with Quick Settings Tile',
          'Smart Bypass routing for local (.uz) services',
          'In-app APK self-updater with SHA-256 verification',
          'GitHub Actions Security CI & Release pipeline'
        ]
      },
      stack: ['Sing-box', 'Xray-core', 'C# / WinTun', 'Android NDK', 'GitHub Actions'],
      links: [
        {
          label: { uz: 'Jonli Web / PWA ↗', en: 'Live Web / PWA ↗' },
          url: 'https://muhammadiyorovsardor01-hue.github.io/zed-ray/',
          primary: true
        },
        {
          label: { uz: 'GitHub Repozitoriy ↗', en: 'GitHub Repository ↗' },
          url: 'https://github.com/muhammadiyorovsardor01-hue/zed-ray',
          primary: false
        }
      ]
    },
    chinese: {
      cat: { uz: 'PWA & GOOGLE PLAY RELEASE', en: 'PWA & GOOGLE PLAY RELEASE' },
      title: 'Easy Chinese (HSK 1–5)',
      summary: {
        uz: "Klassik va yangi HSK 3.0 standartlari asosida xitoy tilini o'rganish uchun to'liq ishlab chiqarishdagi PWA va Google Play ilovasi.",
        en: 'Production PWA and Google Play app for mastering HSK 1–5 Chinese (Classic & New HSK 3.0).'
      },
      challenge: {
        uz: "O'zbek tilida xitoy tili ierogliflari, talaffuzi va HSK lug'atini tizimli, oflayn va bulut sinxronizatsiyasi bilan o'rgatish.",
        en: 'Deliver structured Chinese vocabulary, Hanzi stroke writing, and audio pronunciation in Uzbek with cloud progress sync.'
      },
      arch: {
        uz: "Service Worker oflayn keshi, Firebase Authentication & Firestore bulutli sinxronizatsiya, Vercel build minifikatsiyasi (Terser/CleanCSS) va Android TWA relizi.",
        en: 'Offline-capable Service Worker, Firebase Auth & Firestore cloud sync, minified Vercel production pipeline, and Google Play TWA bundle.'
      },
      highlights: {
        uz: [
          'HSK 1–5 (Classic va New HSK 3.0) lug‘at bazasi',
          'Hanzi ierogliflarini chizish va nutq mashqlari',
          'Firebase Auth + Cloud Sync orqali qurilmalararo saqlash',
          'Google Play uchun tayyorlangan PWA arxitektura'
        ],
        en: [
          'Classic & New HSK 3.0 vocabulary curriculum',
          'Interactive Hanzi stroke canvas & speaking drills',
          'Cross-device sync via Firebase Auth & Firestore',
          'Production minified build & Google Play release'
        ]
      },
      stack: ['PWA / SW', 'Firebase Auth', 'Firestore', 'Google Play', 'Vercel'],
      links: [
        {
          label: { uz: 'GitHub Repozitoriy ↗', en: 'GitHub Repository ↗' },
          url: 'https://github.com/muhammadiyorovsardor01-hue/easy_chinese',
          primary: true
        }
      ]
    },
    gym: {
      cat: { uz: 'TYPESCRIPT + VITE PWA', en: 'TYPESCRIPT + VITE PWA' },
      title: 'GymNotes',
      summary: {
        uz: "Sport zali mashg'ulotlari, shaxsiy rekordlar (PR) va texnika qo'llanmalarini boshqaruvchi tezkor TypeScript PWA ilovasi.",
        en: 'Fast TypeScript + Vite PWA for tracking gym sets, personal records (PRs), rest timers, and form cues.'
      },
      challenge: {
        uz: "Mashg'ulot paytida internet sust bo'lgan zallarda ham 1 soniyada ishlaydigan, setlar va dam olish vaqtini eslab qoladigan qulay kundalik yaratish.",
        en: 'Create a zero-friction offline workout log that tracks weights, automatic rest timers, and form videos mid-session.'
      },
      arch: {
        uz: "TypeScript + Vite asosida modulli frontend, oxlint sifat nazorati, ichki YouTube texnika pleyeri va GitHub Actions orqali GitHub Pages-ga avtomatik deploy.",
        en: 'Modular TypeScript + Vite architecture, oxlint checks, embedded YouTube technique player, and automated GitHub Pages deployment.'
      },
      highlights: {
        uz: [
          'Tezkor +/- vazn va takrorlash (reps) boshqaruvi',
          'Oldingi shaxsiy rekordlarni (PR) avtomatik aniqlash',
          'Avtomatik dam olish taymeri (Rest Timer)',
          'GitHub Actions orqali avtomatik build va deploy'
        ],
        en: [
          'Instant +/- weight & reps logging with checkoffs',
          'Automatic Personal Record (PR) detection',
          'Built-in automatic Rest Timer between sets',
          'Automated Vite build & GitHub Pages workflow'
        ]
      },
      stack: ['TypeScript', 'Vite', 'PWA', 'GitHub Actions', 'YouTube API'],
      links: [
        {
          label: { uz: 'GitHub Repozitoriy ↗', en: 'GitHub Repository ↗' },
          url: 'https://github.com/muhammadiyorovsardor01-hue/gym-notes',
          primary: true
        }
      ]
    }
  };

  // --- 3. Senior Prompt Blueprints ---
  const BLUEPRINTS = {
    uz: {
      arch: `// SYSTEM ROLE: Senior AI Product Architect
[KONTEKST]
Maqsad: G'oyani 48 soatda production MVP ga aylantirish.
Platforma: Web PWA / Mobile / Desktop.

[VAZIFA]
1. Foydalanuvchi asosiy og'rig'ini 1 jumlada aniqla.
2. Minimal, lekin kengaytiriladigan ma'lumotlar strukturasini tuz.
3. Har bir modul uchun aniq kirish/chiqish (I/O) shartini yoz.
4. Ortiqcha kutubxonalarsiz toza arxitektura taklif qil.

[CHIQISH FORMATI]
- Architecture Diagram (Mermaid)
- Core Data Schema (JSON)
- Execution Checklist (P0 -> P2)`,
      eval: `// SYSTEM ROLE: Gemini Multimodal Evaluator
[INPUT]
- Task Type: DET Speaking / Interactive Writing
- Audio / Essay Payload + Target CEFR Rubric

[EVALUATION PIPELINE]
1. Grammatika, leksik boylik va mantiqiy bog'liqlikni tahlil qil.
2. 10–160 shkalada taxminiy ball va CEFR darajasini hisobla.
3. Faqat 3 ta aniq yaxshilash nuqtasini misol bilan ko'rsat.

[CONSTRAINT]
Faqat qat'iy JSON formati. Taxminiy bo'lmagan aniq mezonlar.`,
      ship: `// SYSTEM ROLE: Autonomous Release Engineer
[PIPELINE]
1. Lint & Syntax Check -> Nol ogohlantirish
2. Security Scan -> Yashirin kalitlar sizib chiqishini tekshirish
3. Production Build -> Minifikatsiya / Imzolangan APK
4. Auto-Deploy -> GitHub Actions -> Pages / Releases

[VERIFICATION]
Har bir release SHA-256 checksum va jonli smoke-test bilan tasdiqlansin.`
    },
    en: {
      arch: `// SYSTEM ROLE: Senior AI Product Architect
[CONTEXT]
Goal: Turn a raw concept into a production MVP in 48 hours.
Target: Web PWA / Mobile / Desktop.

[OBJECTIVES]
1. Distill the core user pain point into 1 sharp sentence.
2. Design a minimal, extensible data schema.
3. Specify strict Input/Output contracts per module.
4. Keep architecture lean with zero bloat dependencies.

[OUTPUT FORMAT]
- Architecture Diagram (Mermaid)
- Core Data Schema (JSON)
- Execution Checklist (P0 -> P2)`,
      eval: `// SYSTEM ROLE: Gemini Multimodal Evaluator
[INPUT]
- Task Type: DET Speaking / Interactive Writing
- Audio / Essay Payload + Target CEFR Rubric

[EVALUATION PIPELINE]
1. Evaluate grammar, lexical range, and discourse coherence.
2. Compute calibrated 10–160 score & CEFR mapping.
3. Return top 3 actionable upgrades with concrete examples.

[CONSTRAINT]
Strict JSON output only. Zero hallucinated scores.`,
      ship: `// SYSTEM ROLE: Autonomous Release Engineer
[PIPELINE]
1. Lint & Syntax Check -> Zero warnings
2. Security Scan -> Verify zero leaked secrets/tokens
3. Production Build -> Minified bundle / Signed APK
4. Auto-Deploy -> GitHub Actions -> Pages / Releases

[VERIFICATION]
Verify every release with SHA-256 checksums and live smoke checks.`
    }
  };

  // --- Helper: Toast ---
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  async function copyText(text, successMsgUz, successMsgEn) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(currentLang === 'uz' ? successMsgUz : successMsgEn);
    } catch {
      showToast(currentLang === 'uz' ? 'Nusxalab bo‘lmadi' : 'Copy failed');
    }
  }

  // --- 4. Boot Screen ---
  const bootScreen = document.getElementById('boot-screen');
  if (bootScreen) {
    setTimeout(() => bootScreen.classList.add('done'), 680);
  }

  // --- 5. Apply i18n ---
  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const label = document.getElementById('lang-label');
    if (label) label.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });

    const cmdSearch = document.getElementById('cmd-search');
    if (cmdSearch) {
      cmdSearch.placeholder =
        lang === 'uz'
          ? "Loyiha, bo'lim yoki buyruq qidiring..."
          : 'Search projects, sections, or actions...';
    }

    const msgName = document.getElementById('msg-name');
    const msgBody = document.getElementById('msg-body');
    if (msgName) msgName.placeholder = lang === 'uz' ? 'Azizbek' : 'Alex';
    if (msgBody) {
      msgBody.placeholder =
        lang === 'uz'
          ? "Salom Sardor, AI loyiha bo'yicha gaplashsak..."
          : 'Hi Sardor, let’s collaborate on an AI project...';
    }

    const paCodeEl = document.getElementById('pa-code');
    if (paCodeEl) paCodeEl.textContent = BLUEPRINTS[lang][activeBlueprint];
  }

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLang(currentLang === 'uz' ? 'en' : 'uz');
    showToast(currentLang === 'uz' ? "Til: O'zbekcha" : 'Language: English');
  });

  // --- 6. Live Tashkent Time (UTC+5) ---
  function updateClocks() {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const tashkent = new Date(utc + 5 * 3600 * 1000);
    const pad = (n) => String(n).padStart(2, '0');
    const hhmm = `${pad(tashkent.getHours())}:${pad(tashkent.getMinutes())}`;
    const full = `${hhmm}:${pad(tashkent.getSeconds())}`;

    const navTime = document.getElementById('nav-time');
    const bentoClock = document.getElementById('bento-clock');
    if (navTime) navTime.textContent = hhmm;
    if (bentoClock) bentoClock.textContent = full;
  }
  updateClocks();
  setInterval(updateClocks, 1000);

  // --- 7. Mobile Nav Drawer ---
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // --- 8. Pointer-tracking Spotlight & Magnetic Buttons ---
  document.querySelectorAll('.spotlight').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  document.querySelectorAll('.btn-magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.14;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });

  // --- 9. Scroll Reveal, Active Nav & Metric Counters ---
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const start = performance.now();
        const dur = 900;
        function step(now) {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.round(target * eased));
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );
  document.querySelectorAll('.counter').forEach((el) => counterObserver.observe(el));

  const sections = ['about', 'projects', 'terminal', 'process', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('.nav-links a').forEach((a) => {
            a.classList.toggle('active', a.getAttribute('data-nav') === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -45% 0px' }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));

  // --- 10. Interactive 3D Fibonacci Synaptic Sphere ---
  const canvas = document.getElementById('sphere-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const N = 88;
    const pts = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      pts.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        amber: i % 9 === 0
      });
    }

    const edges = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dz = pts[i].z - pts[j].z;
        if (dx * dx + dy * dy + dz * dz < 0.32) {
          edges.push([i, j]);
        }
      }
    }

    let rotY = 0.4;
    let rotX = 0.25;
    let velY = 0.0045;
    let velX = 0.0012;
    let isVisible = true;
    let pointerDown = false;
    let lastPX = 0;
    let lastPY = 0;

    function resizeSphere() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(200, Math.floor(rect.width * dpr));
      canvas.height = Math.max(200, Math.floor(rect.height * dpr));
    }
    resizeSphere();
    window.addEventListener('resize', resizeSphere);

    canvas.addEventListener('pointerdown', (e) => {
      pointerDown = true;
      lastPX = e.clientX;
      lastPY = e.clientY;
    });
    window.addEventListener('pointerup', () => {
      pointerDown = false;
    });
    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      if (pointerDown) {
        velY = (e.clientX - lastPX) * 0.003;
        velX = (e.clientY - lastPY) * 0.003;
        lastPX = e.clientX;
        lastPY = e.clientY;
      } else {
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        velY += (nx * 0.012 - velY) * 0.06;
        velX += (ny * 0.008 - velX) * 0.06;
      }
    });

    const sphereVis = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    sphereVis.observe(canvas);

    function renderSphere() {
      if (isVisible) {
        rotY += velY;
        rotX += velX;
        velY = velY * 0.985 + 0.0032 * 0.015;
        velX = velX * 0.985 + 0.0008 * 0.015;

        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const R = Math.min(w, h) * 0.34;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        ctx.clearRect(0, 0, w, h);

        const projected = pts.map((p) => {
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.z * cosY + p.x * sinY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.y * sinX;
          const scale = 2.6 / (2.6 - z2);
          return {
            sx: cx + x1 * R * scale,
            sy: cy + y2 * R * scale,
            z: z2,
            scale,
            amber: p.amber
          };
        });

        // Synaptic Edges
        ctx.lineWidth = Math.max(1, w / 460);
        for (let k = 0; k < edges.length; k++) {
          const [i, j] = edges[k];
          const a = projected[i];
          const b = projected[j];
          const depth = (a.z + b.z) * 0.5;
          const alpha = Math.max(0.05, Math.min(0.42, (depth + 1) * 0.2));
          ctx.strokeStyle = `rgba(0, 245, 160, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }

        // Vertices sorted back-to-front
        projected
          .slice()
          .sort((a, b) => a.z - b.z)
          .forEach((p) => {
            const alpha = Math.max(0.2, Math.min(1, (p.z + 1.2) * 0.52));
            const rad = Math.max(1.5, (w / 210) * p.scale);
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, rad, 0, Math.PI * 2);
            ctx.fillStyle = p.amber
              ? `rgba(255, 184, 77, ${alpha.toFixed(3)})`
              : `rgba(0, 245, 160, ${alpha.toFixed(3)})`;
            ctx.fill();
          });
      }
      requestAnimationFrame(renderSphere);
    }
    requestAnimationFrame(renderSphere);
  }

  // --- 11. Case Study Modal ---
  const caseModal = document.getElementById('case-modal');
  const caseClose = document.getElementById('case-close');

  function openProjectModal(id) {
    const p = PROJECTS[id];
    if (!p || !caseModal) return;

    document.getElementById('case-cat').textContent = p.cat[currentLang];
    document.getElementById('case-title').textContent = p.title;
    document.getElementById('case-summary').textContent = p.summary[currentLang];
    document.getElementById('case-challenge').textContent = p.challenge[currentLang];
    document.getElementById('case-arch').textContent = p.arch[currentLang];

    document.getElementById('case-list').innerHTML = p.highlights[currentLang]
      .map((item) => `<li>${item}</li>`)
      .join('');
    document.getElementById('case-stack').innerHTML = p.stack
      .map((s) => `<span>${s}</span>`)
      .join('');
    document.getElementById('case-actions').innerHTML = p.links
      .map(
        (lnk) =>
          `<a href="${lnk.url}" target="_blank" rel="noopener noreferrer" class="btn ${
            lnk.primary ? 'btn-primary' : 'btn-ghost'
          }">${lnk.label[currentLang]}</a>`
      )
      .join('');

    caseModal.hidden = false;
  }

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openProjectModal(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(card.dataset.project);
      }
    });
  });

  caseClose?.addEventListener('click', () => {
    caseModal.hidden = true;
  });
  caseModal?.addEventListener('click', (e) => {
    if (e.target === caseModal) caseModal.hidden = true;
  });

  // --- 12. Interactive AI Shell & Prompt Architect ---
  const termOutput = document.getElementById('term-output');
  const termForm = document.getElementById('term-form');
  const termInput = document.getElementById('term-input');

  const TERM_COMMANDS = {
    help: () =>
      currentLang === 'uz'
        ? "Mavjud buyruqlar: whoami, projects, stack, prompt, contact, clear"
        : 'Available commands: whoami, projects, stack, prompt, contact, clear',
    whoami: () =>
      currentLang === 'uz'
        ? "Sardor Muhammadiyorov — AI Systems & Product Engineer (Toshkent, UTC+5).\nFokus: Gemini API, Prompt Architecture, Web PWA, Android & Windows mahsulotlari."
        : 'Sardor Muhammadiyorov — AI Systems & Product Engineer (Tashkent, UTC+5).\nFocus: Gemini API, Prompt Architecture, Web PWAs, Android & Windows apps.',
    projects: () =>
      [
        '1. DET Prep Studio  — Gemini 2.5 adaptive exam simulator (13 task types)',
        '2. ZedRay PRO       — VLESS/REALITY VPN (Windows Sing-box + Android APK)',
        '3. Easy Chinese     — HSK 1-5 PWA & Google Play + Firebase Cloud Sync',
        '4. GymNotes         — TypeScript + Vite offline gym & PR tracker'
      ].join('\n'),
    stack: () =>
      'AI: Gemini 2.5 Flash/Lite, Claude, ChatGPT, Prompt Engineering\nDev: TypeScript, JS, HTML/CSS, Vite, C#, Android NDK, Firebase, GitHub Actions',
    prompt: () =>
      currentLang === 'uz'
        ? "O'ng paneldagi 'Prompt Architect' shablonlarini ko'ring — har biri real production oqimlari uchun yozilgan."
        : "Check the Prompt Architect panel on the right for live production system prompt blueprints.",
    contact: () =>
      'Telegram : https://t.me/sardor_s08\nGitHub   : https://github.com/muhammadiyorovsardor01-hue\nEmail    : muhammadiyorovsardor01@gmail.com'
  };

  function appendTermLine(text, cls) {
    if (!termOutput) return null;
    const div = document.createElement('div');
    div.className = `term-line ${cls}`;
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
    return div;
  }

  function runTerminalCmd(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      termOutput.innerHTML = '';
      return;
    }
    appendTermLine(`sardor@ai-os:~$ ${cmd}`, 'cmd');
    const handler = TERM_COMMANDS[cmd];
    const response = handler
      ? handler()
      : currentLang === 'uz'
        ? `Noma'lum buyruq: '${cmd}'. 'help' deb yozib ko'ring.`
        : `Unknown command: '${cmd}'. Try 'help'.`;

    const el = appendTermLine('', 'resp');
    if (!el) return;
    let idx = 0;
    const timer = setInterval(() => {
      idx += 4;
      el.textContent = response.slice(0, idx);
      termOutput.scrollTop = termOutput.scrollHeight;
      if (idx >= response.length) clearInterval(timer);
    }, 12);
  }

  // Initial terminal welcome
  appendTermLine('SARDOR AI_OS v2.4 initialized. Type "help" or click a chip above.', 'resp');

  document.getElementById('term-chips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cmd]');
    if (btn) runTerminalCmd(btn.dataset.cmd);
  });

  termForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    runTerminalCmd(termInput.value);
    termInput.value = '';
  });

  // Prompt Architect
  const paCode = document.getElementById('pa-code');
  const paTabs = document.getElementById('pa-tabs');
  if (paCode) paCode.textContent = BLUEPRINTS[currentLang].arch;

  paTabs?.addEventListener('click', (e) => {
    const tab = e.target.closest('.pa-tab');
    if (!tab) return;
    paTabs.querySelectorAll('.pa-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    activeBlueprint = tab.dataset.bp;
    paCode.textContent = BLUEPRINTS[currentLang][activeBlueprint];
  });

  document.getElementById('copy-blueprint')?.addEventListener('click', () => {
    copyText(
      BLUEPRINTS[currentLang][activeBlueprint],
      'Prompt shabloni nusxalandi ✓',
      'Blueprint copied ✓'
    );
  });

  // --- 13. Email Copy & Quick Composer ---
  ['hero-copy-email', 'contact-copy-email'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', (e) => {
      const email = e.currentTarget.dataset.copy;
      copyText(email, 'Email nusxalandi ✓', 'Email copied ✓');
    });
  });

  function buildInquiryMessage() {
    const name = document.getElementById('msg-name')?.value.trim() || 'Mehmon';
    const body = document.getElementById('msg-body')?.value.trim() || '';
    return `Salom Sardor! Men ${name}.\n\n${body}`;
  }

  document.getElementById('quick-composer')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = buildInquiryMessage();
    const url = `https://t.me/sardor_s08?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast(currentLang === 'uz' ? 'Telegram ochildi ↗' : 'Opened in Telegram ↗');
  });

  document.getElementById('copy-msg-btn')?.addEventListener('click', () => {
    const body = document.getElementById('msg-body')?.value.trim();
    if (!body) {
      showToast(currentLang === 'uz' ? 'Avval xabar matnini yozing' : 'Write a message first');
      return;
    }
    copyText(buildInquiryMessage(), 'Xabar matni nusxalandi ✓', 'Message copied ✓');
  });

  // --- 14. Command Palette (⌘K / Ctrl+K) ---
  const cmdPalette = document.getElementById('cmd-palette');
  const cmdSearch = document.getElementById('cmd-search');
  const cmdList = document.getElementById('cmd-list');
  let cmdIndex = 0;

  function getCmdActions() {
    return [
      { title: 'DET Prep Studio (Case Study)', type: 'PROJECT', run: () => openProjectModal('det') },
      { title: 'ZedRay PRO (Case Study)', type: 'PROJECT', run: () => openProjectModal('zedray') },
      { title: 'Easy Chinese (Case Study)', type: 'PROJECT', run: () => openProjectModal('chinese') },
      { title: 'GymNotes (Case Study)', type: 'PROJECT', run: () => openProjectModal('gym') },
      { title: 'Engineering DNA (#about)', type: 'SECTION', run: () => (location.hash = '#about') },
      { title: 'Interactive AI Shell (#terminal)', type: 'SECTION', run: () => (location.hash = '#terminal') },
      { title: 'Contact Sardor (#contact)', type: 'SECTION', run: () => (location.hash = '#contact') },
      {
        title: currentLang === 'uz' ? 'Switch Language → English' : "Tilni almashtirish → O'zbekcha",
        type: 'ACTION',
        run: () => applyLang(currentLang === 'uz' ? 'en' : 'uz')
      },
      {
        title: 'Copy Email (muhammadiyorovsardor01@gmail.com)',
        type: 'ACTION',
        run: () =>
          copyText('muhammadiyorovsardor01@gmail.com', 'Email nusxalandi ✓', 'Email copied ✓')
      },
      {
        title: 'Open GitHub (@muhammadiyorovsardor01-hue)',
        type: 'LINK',
        run: () => window.open('https://github.com/muhammadiyorovsardor01-hue', '_blank', 'noopener')
      },
      {
        title: 'Open Telegram (@sardor_s08)',
        type: 'LINK',
        run: () => window.open('https://t.me/sardor_s08', '_blank', 'noopener')
      }
    ];
  }

  let filteredCmds = getCmdActions();

  function renderCmdList(query = '') {
    const q = query.trim().toLowerCase();
    filteredCmds = getCmdActions().filter(
      (item) => item.title.toLowerCase().includes(q) || item.type.toLowerCase().includes(q)
    );
    cmdIndex = 0;
    cmdList.innerHTML = filteredCmds
      .map(
        (item, idx) =>
          `<button type="button" class="cmd-item ${idx === 0 ? 'selected' : ''}" data-idx="${idx}">
            <span>${item.title}</span>
            <span class="cmd-item-type">${item.type}</span>
          </button>`
      )
      .join('');
  }

  function openCmdPalette() {
    if (!cmdPalette) return;
    cmdPalette.hidden = false;
    cmdSearch.value = '';
    renderCmdList('');
    setTimeout(() => cmdSearch.focus(), 20);
  }

  function closeCmdPalette() {
    if (cmdPalette) cmdPalette.hidden = true;
  }

  document.getElementById('cmd-trigger')?.addEventListener('click', openCmdPalette);
  cmdPalette?.addEventListener('click', (e) => {
    if (e.target === cmdPalette) closeCmdPalette();
  });

  cmdSearch?.addEventListener('input', (e) => renderCmdList(e.target.value));

  cmdList?.addEventListener('click', (e) => {
    const btn = e.target.closest('.cmd-item');
    if (!btn) return;
    const item = filteredCmds[Number(btn.dataset.idx)];
    closeCmdPalette();
    item?.run();
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette.hidden) openCmdPalette();
      else closeCmdPalette();
      return;
    }

    if (e.key === 'Escape') {
      if (cmdPalette && !cmdPalette.hidden) closeCmdPalette();
      if (caseModal && !caseModal.hidden) caseModal.hidden = true;
      return;
    }

    if (cmdPalette && !cmdPalette.hidden && filteredCmds.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdIndex = (cmdIndex + 1) % filteredCmds.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdIndex = (cmdIndex - 1 + filteredCmds.length) % filteredCmds.length;
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const item = filteredCmds[cmdIndex];
        closeCmdPalette();
        item?.run();
        return;
      } else {
        return;
      }
      cmdList.querySelectorAll('.cmd-item').forEach((el, idx) => {
        el.classList.toggle('selected', idx === cmdIndex);
      });
    }
  });

  // --- 15. Footer Year ---
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
