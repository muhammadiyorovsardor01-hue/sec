(() => {
  'use strict';

  let currentLang = 'uz';
  let activeBlueprint = 'arch';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- 1. Complete UZ / EN i18n Dictionary ---
  const I18N = {
    uz: {
      'hero.badge': "✨ AI Tizimlar & Mahsulot Muhandisi — Hamkorlik uchun ochiq →",
      'hero.headline': 'AI TIZIMLAR VA MAHSULOT MUHANDISI',
      'hero.sub':
        "Men shunchaki prompt yozmayman — sun'iy intellekt orkestratsiyasi, toza arxitektura va zamonaviy texnologiyalar orqali Web, Android hamda Windows uchun real ishlaydigan mahsulotlar yarataman.",
      'hero.ctaProjects': "Loyihalarni ko'rish",
      'hero.ctaShell': 'AI Shell',
      'hero.tb1': '4+ SHIPPED APPS',
      'common.copy': 'Nusxalash',
      'about.tag': '01 // MAGIC UI ARCHITECTURE & DNA',
      'about.title': "G'oyadan tayyor mahsulotgacha — jonli ekotizim",
      'about.beamKicker': 'ANIMATED BEAM // AI ORCHESTRATION PIPELINE',
      'about.beamTitle': "AI vositalardan real ko'p-platformali mahsulotlargacha oqim",
      'about.beamHint': 'Tugun ustiga olib boring',
      'about.orbitKicker': 'ORBITING CIRCLES // TEXNOLOGIYALAR',
      'about.listKicker': 'ANIMATED LIST // JONLI FAOLLIK',
      'about.metricsKicker': 'NUMBER TICKER',
      'about.m1': 'Real Mahsulotlar',
      'about.m2': 'AI Modullar',
      'about.m3': 'Platformalar',
      'about.m4': 'Natija',
      'projects.tag': '02 // MAGIC BENTO PRODUCTS',
      'projects.title': 'Ishlab chiqarilgan real loyihalar',
      'projects.sub':
        "Har bir kartani bosing — arxitektura, AI quvuri va jonli GitHub havolalarini ko'rasiz.",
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
      'shell.tag': '03 // MAGIC TERMINAL & PROMPTS',
      'shell.title': 'Interaktiv Terminal va Prompt Arxitekturasi',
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
      'dock.home': 'Bosh sahifa',
      'dock.dna': 'AI DNA',
      'dock.projects': 'Loyihalar',
      'dock.contact': 'Aloqa',
      'modal.challenge': 'Muammo va Maqsad',
      'modal.arch': 'AI & Texnik Arxitektura',
      'modal.highlights': 'Asosiy Imkoniyatlar'
    },
    en: {
      'hero.badge': '✨ AI Systems & Product Engineer — Open for Collaboration →',
      'hero.headline': 'AI SYSTEMS & PRODUCT ENGINEER',
      'hero.sub':
        "I don't just write prompts — I combine AI orchestration, clean system architecture, and modern tooling to ship real-world products across Web, Android, and Windows.",
      'hero.ctaProjects': 'Explore Projects',
      'hero.ctaShell': 'AI Shell',
      'hero.tb1': '4+ SHIPPED APPS',
      'common.copy': 'Copy',
      'about.tag': '01 // MAGIC UI ARCHITECTURE & DNA',
      'about.title': 'From concept to shipped software — a live ecosystem',
      'about.beamKicker': 'ANIMATED BEAM // AI ORCHESTRATION PIPELINE',
      'about.beamTitle': 'Live pipeline from AI engines to cross-platform shipped products',
      'about.beamHint': 'Hover any node',
      'about.orbitKicker': 'ORBITING CIRCLES // CORE STACK',
      'about.listKicker': 'ANIMATED LIST // LIVE FEED',
      'about.metricsKicker': 'NUMBER TICKER',
      'about.m1': 'Shipped Apps',
      'about.m2': 'AI Modules',
      'about.m3': 'Platforms',
      'about.m4': 'Execution',
      'projects.tag': '02 // MAGIC BENTO PRODUCTS',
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
      'shell.tag': '03 // MAGIC TERMINAL & PROMPTS',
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
      'dock.home': 'Home',
      'dock.dna': 'AI DNA',
      'dock.projects': 'Projects',
      'dock.contact': 'Contact',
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
        uz: "Windowsda C# + Sing-box/Xray-core + WinTun (MTU 9000); Androidda VpnService + JNI (libhev-socks5-tunnel.so) hamda GitHub Actions orqali avtomatik imzolangan APK build.",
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
        uz: "Service Worker oflayn keshi, Firebase Authentication & Firestore bulutli sinxronizatsiya, Vercel build minifikatsiyasi va Android TWA relizi.",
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

  // --- 3. Senior Prompt Blueprints (UZ / EN) ---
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

  // --- Toast & Clipboard ---
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // --- Confetti Micro-Burst ---
  const confettiCanvas = document.getElementById('confetti-canvas');
  const cCtx = confettiCanvas?.getContext('2d');
  let confettiParticles = [];
  let confettiAnim = null;

  function resizeConfetti() {
    if (!confettiCanvas) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeConfetti();
  window.addEventListener('resize', resizeConfetti);

  function fireConfetti(x, y) {
    if (prefersReducedMotion || !cCtx || !confettiCanvas) return;
    const colors = ['#00f5a0', '#38bdf8', '#ffb84d', '#c084fc', '#ffffff'];
    for (let i = 0; i < 28; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 5.5;
      confettiParticles.push({
        x: x ?? window.innerWidth / 2,
        y: y ?? window.innerHeight / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 3 + Math.random() * 3.5,
        color: colors[i % colors.length],
        life: 1
      });
    }
    if (!confettiAnim) {
      const tick = () => {
        cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiParticles = confettiParticles.filter((p) => p.life > 0.03);
        confettiParticles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.16;
          p.vx *= 0.98;
          p.life -= 0.024;
          cCtx.globalAlpha = p.life;
          cCtx.fillStyle = p.color;
          cCtx.fillRect(p.x, p.y, p.size, p.size);
        });
        cCtx.globalAlpha = 1;
        if (confettiParticles.length > 0) {
          confettiAnim = requestAnimationFrame(tick);
        } else {
          confettiAnim = null;
          cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
      };
      confettiAnim = requestAnimationFrame(tick);
    }
  }

  async function copyText(text, successMsgUz, successMsgEn, event) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(currentLang === 'uz' ? successMsgUz : successMsgEn);
      if (event) fireConfetti(event.clientX, event.clientY);
    } catch {
      showToast(currentLang === 'uz' ? "Nusxalab bo'lmadi" : 'Copy failed');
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

  function toggleLanguage() {
    applyLang(currentLang === 'uz' ? 'en' : 'uz');
    showToast(currentLang === 'uz' ? "Til: O'zbekcha" : 'Language: English');
  }
  document.getElementById('lang-toggle')?.addEventListener('click', toggleLanguage);
  document.getElementById('dock-lang')?.addEventListener('click', toggleLanguage);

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

  // --- 7. Magic UI Meteors Spawner ---
  const meteorsLayer = document.getElementById('meteors-layer');
  if (meteorsLayer && !prefersReducedMotion) {
    for (let i = 0; i < 14; i++) {
      const m = document.createElement('span');
      m.className = 'meteor';
      m.style.left = `${Math.floor(Math.random() * 110)}%`;
      m.style.top = `${Math.floor(Math.random() * 45) - 10}%`;
      m.style.setProperty('--mdur', `${(3.8 + Math.random() * 4.2).toFixed(2)}s`);
      m.style.setProperty('--mdel', `${(-Math.random() * 6).toFixed(2)}s`);
      meteorsLayer.appendChild(m);
    }
  }

  // --- 8. Magic UI Card Spotlight & Subtle 3D Tilt ---
  document.querySelectorAll('.magic-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (!prefersReducedMotion && card.classList.contains('project-card')) {
        const rx = ((y / rect.height) - 0.5) * -4;
        const ry = ((x / rect.width) - 0.5) * 4;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      }
    });
    card.addEventListener('pointerleave', () => {
      if (card.classList.contains('project-card')) {
        card.style.transform = '';
      }
    });
  });

  // --- 9. Animated Beam Node Highlighting ---
  const beamCard = document.getElementById('beam-card');
  if (beamCard) {
    beamCard.querySelectorAll('.beam-node').forEach((node) => {
      const id = node.getAttribute('data-node');
      node.addEventListener('pointerenter', () => {
        beamCard.querySelectorAll(`[data-node="${id}"]`).forEach((el) => el.classList.add('is-active'));
      });
      node.addEventListener('pointerleave', () => {
        beamCard.querySelectorAll(`[data-node="${id}"]`).forEach((el) => el.classList.remove('is-active'));
      });
    });
  }

  // --- 10. Magic UI Animated List Loop ---
  const animatedListEl = document.getElementById('animated-list');
  const FEED_ITEMS = [
    { tag: 'AI', title: 'DET Prep Studio — Gemini 2.5 Audio Eval', sub: '13 task types • 10–160 score engine', amber: false },
    { tag: 'VPN', title: 'ZedRay PRO — Signed Android APK CI', sub: 'VLESS + REALITY • .uz Smart Bypass', amber: true },
    { tag: 'PWA', title: 'Easy Chinese — Firebase Cloud Sync', sub: 'HSK 1–5 & 3.0 • Google Play Release', amber: false },
    { tag: 'GYM', title: 'GymNotes — PR & Rest Timer Engine', sub: 'TypeScript + Vite • GitHub Pages', amber: true },
    { tag: 'SYS', title: 'Prompt Architect — JSON Eval Pipeline', sub: 'Zero-hallucination rubric scoring', amber: false }
  ];

  if (animatedListEl) {
    let feedIdx = 0;
    let feedVisible = true;

    function pushFeedItem() {
      const item = FEED_ITEMS[feedIdx % FEED_ITEMS.length];
      feedIdx++;
      const row = document.createElement('div');
      row.className = 'anim-list-item';
      row.innerHTML = `
        <div class="ali-icon ${item.amber ? 'amber' : ''}">${item.tag}</div>
        <div class="ali-body">
          <div class="ali-title">${item.title}</div>
          <div class="ali-sub">${item.sub}</div>
        </div>
      `;
      animatedListEl.prepend(row);
      while (animatedListEl.children.length > 4) {
        animatedListEl.lastElementChild.remove();
      }
    }

    // Seed initial 4 items
    for (let i = 0; i < 4; i++) pushFeedItem();

    const listObs = new IntersectionObserver(
      (entries) => {
        feedVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.1 }
    );
    listObs.observe(animatedListEl);

    if (!prefersReducedMotion) {
      setInterval(() => {
        if (feedVisible) pushFeedItem();
      }, 2600);
    }
  }

  // --- 11. Blur Fade Scroll Reveal, Active Dock & Number Ticker ---
  const blurEls = Array.from(document.querySelectorAll('.blur-fade'));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '0px 0px -20px 0px' }
  );
  blurEls.forEach((el) => revealObserver.observe(el));

  function checkBlurReveals() {
    const cutoff = window.innerHeight * 0.96;
    blurEls.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      if (el.getBoundingClientRect().top <= cutoff) {
        el.classList.add('is-visible');
        revealObserver.unobserve(el);
      }
    });
  }
  window.addEventListener('scroll', checkBlurReveals, { passive: true });
  setTimeout(checkBlurReveals, 120);

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const start = performance.now();
        const dur = 950;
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

  const sections = ['hero', 'about', 'projects', 'terminal', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('.dock-item[data-nav]').forEach((a) => {
            a.classList.toggle('active', a.getAttribute('data-nav') === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -45% 0px' }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));

  // --- 12. Magic UI Dotted 3D Globe (#globe-canvas) ---
  const globeCanvas = document.getElementById('globe-canvas');
  if (globeCanvas) {
    const ctx = globeCanvas.getContext('2d');
    const DOTS = 320;
    const pts = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    // Deterministic pseudo-continent density mask on unit sphere
    for (let i = 0; i < DOTS; i++) {
      const y = 1 - (i / (DOTS - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const cluster =
        Math.sin(x * 3.4 + z * 2.1) + Math.cos(y * 3.8 - x * 1.9);
      const isLand = cluster > -0.25;
      pts.push({ x, y, z, isLand, amber: i % 27 === 0 });
    }

    // Tashkent ~ 41.3°N, 69.3°E marker
    const lat = (41.3 * Math.PI) / 180;
    const lon = (69.3 * Math.PI) / 180;
    const tashkentPt = {
      x: Math.cos(lat) * Math.cos(lon),
      y: -Math.sin(lat),
      z: Math.cos(lat) * Math.sin(lon)
    };

    // Global connection target points
    const targets = [
      { lat: 37.7, lon: -122.4 }, // SF
      { lat: 51.5, lon: -0.1 },   // London
      { lat: 35.6, lon: 139.7 },  // Tokyo
      { lat: 25.2, lon: 55.2 }    // Dubai
    ].map((t) => {
      const la = (t.lat * Math.PI) / 180;
      const lo = (t.lon * Math.PI) / 180;
      return {
        x: Math.cos(la) * Math.cos(lo),
        y: -Math.sin(la),
        z: Math.cos(la) * Math.sin(lo)
      };
    });

    let rotY = -1.1;
    let rotX = 0.28;
    let velY = 0.0038;
    let velX = 0;
    let globeVisible = true;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let pulsePhase = 0;

    function resizeGlobe() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = globeCanvas.getBoundingClientRect();
      globeCanvas.width = Math.max(220, Math.floor(rect.width * dpr));
      globeCanvas.height = Math.max(220, Math.floor(rect.height * dpr));
    }
    resizeGlobe();
    window.addEventListener('resize', resizeGlobe);

    globeCanvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener('pointerup', () => {
      dragging = false;
    });
    globeCanvas.addEventListener('pointermove', (e) => {
      if (dragging) {
        velY = (e.clientX - lastX) * 0.004;
        velX = (e.clientY - lastY) * 0.004;
        lastX = e.clientX;
        lastY = e.clientY;
      } else {
        const rect = globeCanvas.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        velY += (nx * 0.009 - velY) * 0.05;
      }
    });

    const globeObs = new IntersectionObserver(
      (entries) => {
        globeVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    globeObs.observe(globeCanvas);

    function project(p, cx, cy, R, cosY, sinY, cosX, sinX) {
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;
      return {
        sx: cx + x1 * R,
        sy: cy + y2 * R,
        z: z2
      };
    }

    function drawGlobe() {
      if (globeVisible) {
        if (!prefersReducedMotion) {
          rotY += velY;
          rotX = Math.max(-0.6, Math.min(0.6, rotX + velX));
          velY = velY * 0.97 + 0.0034 * 0.03;
          velX *= 0.92;
          pulsePhase += 0.04;
        }

        const w = globeCanvas.width;
        const h = globeCanvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const R = Math.min(w, h) * 0.355;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        ctx.clearRect(0, 0, w, h);

        // Atmospheric rim glow
        const rim = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.18);
        rim.addColorStop(0, 'rgba(0, 245, 160, 0.04)');
        rim.addColorStop(0.75, 'rgba(56, 189, 248, 0.08)');
        rim.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = rim;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
        ctx.fill();

        // Globe outline ring
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = Math.max(1, w / 420);
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();

        // Dots
        pts.forEach((pt) => {
          const pr = project(pt, cx, cy, R, cosY, sinY, cosX, sinX);
          if (pr.z < -0.25) return;
          const depthAlpha = Math.max(0.08, (pr.z + 1) * 0.48);
          const rad = pt.isLand ? Math.max(1.5, w / 215) : Math.max(0.9, w / 340);
          ctx.beginPath();
          ctx.arc(pr.sx, pr.sy, rad, 0, Math.PI * 2);
          if (pt.amber && pt.isLand) {
            ctx.fillStyle = `rgba(255, 184, 77, ${(depthAlpha * 0.95).toFixed(3)})`;
          } else if (pt.isLand) {
            ctx.fillStyle = `rgba(0, 245, 160, ${(depthAlpha * 0.85).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(148, 163, 184, ${(depthAlpha * 0.22).toFixed(3)})`;
          }
          ctx.fill();
        });

        // Tashkent Marker + Global Arcs
        const tProj = project(tashkentPt, cx, cy, R, cosY, sinY, cosX, sinX);
        if (tProj.z > -0.15) {
          targets.forEach((tg) => {
            const gProj = project(tg, cx, cy, R, cosY, sinY, cosX, sinX);
            if (gProj.z < -0.2) return;
            const mx = (tProj.sx + gProj.sx) * 0.5;
            const my = (tProj.sy + gProj.sy) * 0.5 - R * 0.24;
            ctx.beginPath();
            ctx.moveTo(tProj.sx, tProj.sy);
            ctx.quadraticCurveTo(mx, my, gProj.sx, gProj.sy);
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
            ctx.lineWidth = Math.max(1, w / 380);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(gProj.sx, gProj.sy, Math.max(2, w / 160), 0, Math.PI * 2);
            ctx.fillStyle = '#38bdf8';
            ctx.fill();
          });

          const pulseR = (Math.sin(pulsePhase) * 0.5 + 0.5) * (w / 42) + (w / 110);
          ctx.beginPath();
          ctx.arc(tProj.sx, tProj.sy, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(0, 245, 160, 0.55)';
          ctx.lineWidth = Math.max(1.2, w / 350);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(tProj.sx, tProj.sy, Math.max(3.5, w / 110), 0, Math.PI * 2);
          ctx.fillStyle = '#00f5a0';
          ctx.fill();
        }
      }
      requestAnimationFrame(drawGlobe);
    }
    requestAnimationFrame(drawGlobe);
  }

  // --- 13. Magic UI Floating macOS Dock Magnification ---
  const dock = document.getElementById('magic-dock');
  if (dock && !prefersReducedMotion) {
    const dockItems = Array.from(dock.querySelectorAll('.dock-item'));
    dock.addEventListener('pointermove', (e) => {
      dockItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = Math.abs(e.clientX - center);
        const radius = 120;
        const scale = dist < radius ? 1 + 0.46 * Math.cos((dist / radius) * (Math.PI / 2)) : 1;
        item.style.transform = `translateY(${-(scale - 1) * 14}px) scale(${scale.toFixed(3)})`;
      });
    });
    dock.addEventListener('pointerleave', () => {
      dockItems.forEach((item) => {
        item.style.transform = '';
      });
    });
  }

  // --- 14. Case Study Modal ---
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

  // --- 15. Interactive AI Shell & Prompt Architect ---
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
        : 'Check the Prompt Architect panel on the right for live production system prompt blueprints.',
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

  appendTermLine('MAGIC_UI AI_OS v3.0 ready. Type "help" or click a chip above.', 'resp');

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

  document.getElementById('copy-blueprint')?.addEventListener('click', (e) => {
    copyText(
      BLUEPRINTS[currentLang][activeBlueprint],
      'Prompt shabloni nusxalandi ✓',
      'Blueprint copied ✓',
      e
    );
  });

  // --- 16. Email Copy & Quick Composer ---
  ['hero-copy-email', 'contact-copy-email'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', (e) => {
      const email = e.currentTarget.dataset.copy;
      copyText(email, 'Email nusxalandi ✓', 'Email copied ✓', e);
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
    fireConfetti(window.innerWidth / 2, window.innerHeight * 0.7);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast(currentLang === 'uz' ? 'Telegram ochildi ↗' : 'Opened in Telegram ↗');
  });

  document.getElementById('copy-msg-btn')?.addEventListener('click', (e) => {
    const body = document.getElementById('msg-body')?.value.trim();
    if (!body) {
      showToast(currentLang === 'uz' ? 'Avval xabar matnini yozing' : 'Write a message first');
      return;
    }
    copyText(buildInquiryMessage(), 'Xabar matni nusxalandi ✓', 'Message copied ✓', e);
  });

  // --- 17. Command Palette (⌘K / Ctrl+K) ---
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
      { title: 'Magic UI Architecture (#about)', type: 'SECTION', run: () => (location.hash = '#about') },
      { title: 'Interactive AI Shell (#terminal)', type: 'SECTION', run: () => (location.hash = '#terminal') },
      { title: 'Contact Sardor (#contact)', type: 'SECTION', run: () => (location.hash = '#contact') },
      {
        title: currentLang === 'uz' ? 'Switch Language → English' : "Tilni almashtirish → O'zbekcha",
        type: 'ACTION',
        run: toggleLanguage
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
  document.getElementById('dock-cmd')?.addEventListener('click', openCmdPalette);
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

  // --- 18. Footer Year ---
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
