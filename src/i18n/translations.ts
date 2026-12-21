// Bilingual copy for the Athletica landing page (11 Dec 2026).
//
// Arabic is Egyptian-friendly Modern Standard Arabic: professional register,
// correct fitness-coaching terminology, no heavy slang. English copy is the
// pre-existing page copy, kept as-is except where a claim was softened
// (see notes inline).
//
// Owner decisions updated 21 Dec 2026: announce 7 Jan 2027, founding
// doors 10-14 Jan 2027 (close midnight Cairo), 60 founding coaches
// (landing registrants only) 60% off first annual year + 25% renewal
// discount locked, 14-day trial with no payment details upfront.
// Public counter = landing registrants + Ahmed's interested/converted
// (27 on 21 Dec 2026); method written under the counter.

export type Locale = "ar" | "en";

export const SITE_URL = "https://www.athleticaapp.com";

export const localePath = (locale: Locale) => (locale === "ar" ? "/ar" : "/en");

const en = {
  meta: {
    title: "Athletica — The Operating System for Fitness Coaches",
    description:
      "Manage clients, deliver workout programs, track progress, and automate your coaching business — built specifically for fitness trainers in Egypt and MENA.",
    ogDescription:
      "Replace WhatsApp chaos and manual spreadsheets with one professional platform for your coaching business.",
    keywords:
      "fitness coaching platform, personal trainer software, client management for coaches, Egypt fitness, MENA personal trainers, workout program builder",
  },
  nav: {
    home: "Home",
    why: "Why Athletica",
    platform: "Platform",
    features: "Features",
    pricing: "Pricing",
    faq: "FAQ",
    joinWaitlist: "Join Waitlist",
    joinPilot: "Join Pilot Waitlist",
    toggleMenu: "Toggle navigation menu",
    switchLabel: "العربية",
    switchAria: "Switch to Arabic",
    logoAlt: "Athletica logo",
  },
  hero: {
    badge: "Accepting Founding Coaches — 60 Spots Only",
    h1Lead: "The Operating System for",
    h1Accent: "Fitness Coaches.",
    sub: "Manage clients, deliver structured workout programs, and track progress — all in one professional platform built specifically for fitness trainers in Egypt & MENA.",
    ctaJoin: "Join the Waitlist",
    ctaHow: "See How It Works",
    microFree: "14-day free trial",
    microCard: "No payment details upfront",
    mockTitle: "Athletica — Coach Command Center",
    mockRoster: "Active Coaching Roster",
    mockRosterSub: "14 active clients this week",
    mockAdd: "+ Add New Client",
    mockClients: [
      { name: "Ahmed Karim", plan: "Hypertrophy Program · Week 4", badge: "On Track" },
      { name: "Sara Mahmoud", plan: "Fat Loss & Conditioning · Week 2", badge: "Check-in Due" },
      { name: "Omar Tarek", plan: "Strength & Mobility · Week 1", badge: "Program Sent" },
    ],
  },
  stats: [
    { value: "60 Coaches", label: "Exclusive Pilot Cohort" },
    { value: "Cairo & Ismailia", label: "Primary Launch Hubs" },
    { value: "100% Keep", label: "Keep Your Direct Earnings" },
  ],
  problem: {
    eyebrow: "The Problem",
    title: "Coaches are running real businesses with the wrong tools.",
    sub: "Personal trainers are forced to glue together generic messaging apps and static files to run their entire business.",
    cards: [
      {
        title: "WhatsApp Chaos",
        desc: "Workout updates, check-in photos, payment receipts, and schedule changes get buried in endless group chats.",
      },
      {
        title: "Manual Spreadsheets",
        desc: "Tracking client progress across separate Excel sheets. Hard to read on mobile, zero automated insight.",
      },
      {
        title: "Disorganized System",
        desc: "No centralized dashboard. No clean workout delivery. PDF files sent over WhatsApp look unprofessional.",
      },
    ],
    closingLead: "Coaches lose hours every week managing administrative chaos instead of coaching.",
    closingAccent: "Athletica replaces that chaos.",
  },
  solution: {
    eyebrow: "The Athletica Advantage",
    title: "One platform. Everything you need to run your coaching business.",
    sub: "Athletica unifies client management, workout building, and progress tracking into a single sleek application.",
    beforeTitle: "Before Athletica (Traditional Way)",
    before: [
      { label: "WhatsApp Messaging", sub: "Scattered check-ins & buried files" },
      { label: "Excel / Sheets", sub: "Manual & non-responsive progress tracking" },
      { label: "PDF Workouts", sub: "Hard for clients to execute at the gym" },
      { label: "Calendar Apps", sub: "No-shows with zero record or accountability" },
    ],
    afterTitle: "After Athletica (The Ultimate Way)",
    after: [
      { label: "Client Hub", sub: "See every client's status & progress at a glance" },
      { label: "Workout Builder", sub: "Build & assign programs in 1 click" },
      { label: "Progress Logs", sub: "Visual charts for weights, reps, and body metrics" },
      { label: "Smart Scheduling", sub: "Automated session management & check-in alerts" },
    ],
  },
  features: {
    eyebrow: "Core Capabilities",
    title: "Built for how coaches actually work.",
    sub: "Designed hand-in-hand with active trainers in Egypt and the MENA region.",
    cards: [
      {
        title: "Client Management",
        desc: "Organize client profiles, medical history, subscription statuses, and goals in one unified list.",
      },
      {
        title: "Workout Programming",
        desc: "Create custom exercise sets, reps, and tempo programs. Deliver interactive workout guides directly to clients.",
      },
      {
        title: "Progress Tracking",
        desc: "Automate body metric logs, weight progression graphs, and photo check-in comparisons.",
      },
      {
        title: "Session Scheduling",
        desc: "Manage 1-on-1 sessions, group classes, and client check-in deadlines without back-and-forth messages.",
      },
      {
        title: "Direct Messaging",
        desc: "Keep all client chats organized inside Athletica instead of mixing personal and business WhatsApp chats.",
      },
      {
        title: "Coach Analytics",
        desc: "Identify inactive clients who need motivation, track monthly retention, and monitor total revenue.",
      },
    ],
  },
  pilot: {
    badge: "Founding Cohort Opportunity",
    title: "We are looking for our first 60 founding coaches.",
    sub: "Be part of the founding group. Shape the product roadmap. Receive priority onboarding and permanent founding perks.",
    points: [
      "60% off your first annual year",
      "Direct line to the product & engineering team",
      "25% renewal discount locked after year one",
    ],
    cta: "Apply for Early Access",
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Simple plans that grow with your roster.",
    sub: "Founding coaches (first 60) get 60% off the first annual year and a 25% renewal discount locked after that. Every plan starts with a 14-day free trial — no payment details upfront.",
    perMonth: "EGP / month",
    clients: (n: number) => `Up to ${n} clients`,
    foundingYear: (price: string) => `Founding first year: ${price} EGP/year (60% off)`,
    cta: "Reserve a founding seat",
    plans: [
      { name: "Squad", price: 500, clients: 10, foundingAnnual: "2,400" },
      { name: "Battalion", price: 1000, clients: 25, foundingAnnual: "4,800" },
      { name: "Army", price: 2000, clients: 50, foundingAnnual: "9,600" },
    ],
    note: "Announced 7 January 2027. Founding doors open 10 January and close 14 January 2027 at midnight (Cairo). The founding offer is for landing registrants only. After the 60 founding seats are gone, registration continues on the waitlist at normal launch pricing with the same 14-day trial.",
  },
  founding: {
    seatsLeft: (n: number) => `${n} founding seats left`,
    seatsGone: "Founding seats are gone — waitlist is open",
    waitlistCount: (n: number) => `${n} interested coaches`,
    counterMethod: (landing: number, ahmed: number) =>
      `How we count: ${landing} registered on this page + ${ahmed} interested/converted coaches from our outreach = ${landing + ahmed}. Founding seats are for landing registrants only.`,
    closesIn: "Founding doors close in",
    closed: "Founding doors are closed",
    days: "days", hours: "hours", minutes: "min", seconds: "sec",
  },
  // Definitional blocks written so search and AI answer engines can quote
  // them directly. Facts only, from existing copy.
  about: {
    eyebrow: "About Athletica",
    title: "What is Athletica?",
    blocks: [
      {
        heading: "What is Athletica?",
        body: "Athletica is an all-in-one operating platform for fitness coaches. It brings client management, workout programming, progress tracking, session scheduling, and client messaging into one professional workspace, replacing the mix of WhatsApp chats, Excel spreadsheets, and PDF files many coaches use today.",
      },
      {
        heading: "Who is Athletica for?",
        body: "Athletica is built for personal trainers, online fitness coaches, and coaching businesses in Egypt and the MENA region — whether you coach clients in person, online one-on-one, in a hybrid model, or in groups.",
      },
      {
        heading: "How does joining work?",
        body: "Join the waitlist with your email and WhatsApp number and answer five short questions about your coaching. Founding pilot coaches get free access during the pilot, priority onboarding, and a direct line to the product team. No credit card is required to join the waitlist.",
      },
    ],
  },
  form: {
    badge: "Limited Founding Coach Spots",
    titleLead: "Still Managing Clients",
    titleAccent: "on WhatsApp & Excel?",
    sub: "Join the first 60 coaches getting early access to Athletica — the professional platform built for coaches like you.",
    stepOf: (current: number, total: number) => `Step ${current} of ${total}`,
    back: "← Back",
    nameLabel: "Your name",
    namePlaceholder: "Coach name",
    nameError: "Please enter your name.",
    typeLabel: "I want to",
    typeFounding: "Reserve a founding seat (60% off first year)",
    typeFoundingClosed: "Founding seats are full",
    typeWaitlist: "Join the waitlist (normal launch price)",
    emailLabel: "Email address",
    emailPlaceholder: "coach@example.com",
    emailError: "Please enter a valid email address (e.g., coach@example.com).",
    whatsappLabel: "WhatsApp number",
    whatsappPlaceholder: "+20 1XX XXX XXXX",
    whatsappError: "Please enter a valid WhatsApp number with country code.",
    whatsappHint: "We will send your early access invite directly on WhatsApp.",
    continue: "Continue to Questions",
    privacy: "🔒 No spam ever. 100% confidential. No credit card required.",
    submitting: "Submitting your profile...",
    submitError: "Something went wrong while saving your spot. Please try again.",
    doneBadge: "✓ Registration confirmed",
    doneTitle: "You're in! 🎉",
    doneBody: (email: string, seat: number | null) =>
      seat
        ? `Founding seat #${seat} is reserved for ${email} with 60% off your first annual year and 25% renewal locked. Check your inbox for confirmation.`
        : `You're on the waitlist (${email}) at normal launch pricing with a 14-day trial. Check your inbox for confirmation.`,
    doneNote:
      "Questions? Message us on WhatsApp. Founding doors close 14 January 2027 at midnight (Cairo).",
    // `value` is what is submitted to the API: canonical English in both
    // locales so stored answers stay consistent and analysable.
    questions: [
      {
        id: "clients_count",
        label: "How many clients are you currently coaching?",
        options: [
          { value: "1–5 clients", label: "1–5 clients" },
          { value: "6–15 clients", label: "6–15 clients" },
          { value: "16–30 clients", label: "16–30 clients" },
          { value: "30+ clients", label: "30+ clients" },
        ],
      },
      {
        id: "current_tools",
        label: "What tools are you using right now to manage your coaching?",
        options: [
          { value: "WhatsApp only", label: "WhatsApp only" },
          { value: "WhatsApp + Excel / Google Sheets", label: "WhatsApp + Excel / Google Sheets" },
          {
            value: "Another coaching app (Trainerize, TrueCoach, etc.)",
            label: "Another coaching app (Trainerize, TrueCoach, etc.)",
          },
          {
            value: "Nothing — I manage it manually in my head",
            label: "Nothing — I manage it manually in my head",
          },
        ],
      },
      {
        id: "biggest_pain",
        label: "What is your biggest daily challenge as a coach?",
        options: [
          {
            value: "Tracking client progress is too manual & fragmented",
            label: "Tracking client progress is too manual & fragmented",
          },
          {
            value: "Client communication & check-ins are scattered everywhere",
            label: "Client communication & check-ins are scattered everywhere",
          },
          {
            value: "Building and sending workout programs takes too long",
            label: "Building and sending workout programs takes too long",
          },
          {
            value: "Looking unprofessional with current tools & PDFs",
            label: "Looking unprofessional with current tools & PDFs",
          },
        ],
      },
      {
        id: "coaching_type",
        label: "What type of coaching do you provide?",
        options: [
          { value: "In-person personal training", label: "In-person personal training" },
          { value: "Online 1-on-1 coaching", label: "Online 1-on-1 coaching" },
          { value: "Hybrid (both in-person & online)", label: "Hybrid (both in-person & online)" },
          { value: "Group training / Bootcamps", label: "Group training / Bootcamps" },
        ],
      },
      {
        id: "would_try_tool",
        label: "If Athletica saved you hours every week, would you adopt it?",
        options: [
          {
            value: "Yes — I'm actively looking for a better system",
            label: "Yes — I'm actively looking for a better system",
          },
          {
            value: "Yes — but I want to see the pilot demo first",
            label: "Yes — but I want to see the pilot demo first",
          },
          { value: "Maybe — depending on pricing", label: "Maybe — depending on pricing" },
          { value: "No — I'm content with my current setup", label: "No — I'm content with my current setup" },
        ],
      },
    ],
  },
  faq: {
    eyebrow: "Got Questions?",
    title: "Frequently Asked Questions",
    sub: "Everything you need to know about joining the Athletica pilot cohort.",
    items: [
      {
        q: "What is Athletica and who is it designed for?",
        a: "Athletica is an all-in-one operating platform specifically designed for fitness trainers, personal coaches, and online fitness entrepreneurs in Egypt and the MENA region. It replaces fragmented tools like WhatsApp, Excel, and PDFs with a single professional workspace for client management, workout programming, progress tracking, and scheduling.",
      },
      {
        q: "How does the Founding Pilot Program work?",
        a: "The pilot program is strictly limited to 60 founding coaches. As a pilot coach, you receive 100% free access to the platform during the pilot phase, a direct line to our founding product team to shape feature priorities, and permanent founding coach perks when we officially launch publicly.",
      },
      {
        q: "Is Athletica available in Arabic?",
        a: "Yes — this page and the waitlist are available in Arabic and English, and Arabic is central to what we're building for coaches in Egypt and the MENA region. Pilot coaches will help shape how it works in the product.",
      },
      {
        q: "Can I import existing client logs and workout plans from Excel?",
        a: "Yes. Our team will help pilot coaches import existing client rosters, exercise templates, and workout spreadsheets directly into Athletica during onboarding so you don't lose any client history.",
      },
      {
        q: "How is my client data protected?",
        a: "Your data security and client confidentiality are top priorities. We only use your contact details to manage your waitlist place and pilot onboarding, and we never sell or share your information with third parties.",
      },
      {
        q: "How much will Athletica cost after the pilot phase?",
        // Softened 11 Dec 2026: the previous "up to 50% off" figure is an
        // unconfirmed pricing decision, so no percentage is quoted.
        a: "Pilot coaches will lock in exclusive founding coach pricing for life once commercial subscriptions launch. There are no credit cards required to join the waitlist.",
      },
    ],
  },
  footer: {
    tagline: "Where Fitness Coaches Build Real Businesses.",
    product: "Product",
    features: "Features",
    beforeAfter: "Before vs After",
    pilotProgram: "Pilot Program",
    faq: "FAQ",
    regions: "Regions",
    regionList: [
      "🇪🇬 Egypt (Cairo & Ismailia)",
      "🇸🇦 Saudi Arabia",
      "🇦🇪 UAE",
      "🇯🇴 Jordan",
    ],
    connect: "Connect",
    privacyPolicy: "Privacy Policy",
    deleteAccount: "Delete Account",
    whatsapp: "WhatsApp",
    rights: (year: number) =>
      `© ${year} Athletica. All rights reserved. Built for coaches in MENA.`,
    logoAlt: "Athletica logo",
  },
  notFound: {
    title: "Page Not Found",
    body: "The page you are looking for does not exist or has been moved.",
    home: "Return to Home",
  },
  // Live waitlist counter + giant-number closing section. The number is
  // rendered ONLY from the real API count above the display threshold;
  // below it (or on any failure) the closing shows founding copy with
  // no number. Never hard-code a count here.
  counter: {
    live: "Live",
    heroLabel: (count: number) => `${count} coaches on the waitlist`,
    closingLabel: "Coaches on the waitlist",
    closingLineLead: "Your coaching business deserves",
    closingLineAccent: "one home.",
    foundingTitle: "Be one of the first coaches in.",
    foundingBody:
      "The founding pilot cohort is forming now. Join the waitlist and help shape the platform built for coaches in Egypt & MENA.",
    cta: "Join the Waitlist",
  },
  stickyCta: {
    join: "Reserve your founding seat",
    note: "14-day trial · no payment details upfront",
  },
};

export type Copy = typeof en;

const ar: Copy = {
  meta: {
    title: "أثليتيكا — نظام التشغيل لمدربي اللياقة البدنية",
    description:
      "أدر عملاءك، وقدّم برامج التدريب، وتابع التقدم، ونظّم عملك في التدريب من منصة واحدة مصممة خصيصًا لمدربي اللياقة البدنية في مصر والمنطقة العربية.",
    ogDescription:
      "استبدل فوضى واتساب وجداول البيانات اليدوية بمنصة احترافية واحدة لإدارة عملك في التدريب.",
    keywords:
      "منصة تدريب لياقة بدنية, برنامج مدرب شخصي, إدارة عملاء المدربين, لياقة مصر, مدربون شخصيون, بناء برامج تدريب",
  },
  nav: {
    home: "الرئيسية",
    why: "لماذا أثليتيكا",
    platform: "المنصة",
    features: "المميزات",
    pricing: "الأسعار",
    faq: "الأسئلة الشائعة",
    joinWaitlist: "انضم لقائمة الانتظار",
    joinPilot: "انضم لقائمة المرحلة التجريبية",
    toggleMenu: "فتح أو إغلاق قائمة التنقل",
    switchLabel: "English",
    switchAria: "التبديل إلى الإنجليزية",
    logoAlt: "شعار أثليتيكا",
  },
  hero: {
    badge: "نستقبل المدربين المؤسسين — 60 مكانًا فقط",
    h1Lead: "نظام التشغيل",
    h1Accent: "لمدربي اللياقة البدنية.",
    sub: "أدر عملاءك، وقدّم برامج تدريب منظمة، وتابع تقدمهم — كل ذلك في منصة احترافية واحدة مصممة خصيصًا لمدربي اللياقة البدنية في مصر والمنطقة العربية.",
    ctaJoin: "انضم لقائمة الانتظار",
    ctaHow: "شاهد كيف تعمل المنصة",
    microFree: "تجربة مجانية 14 يوم",
    microCard: "من غير بيانات دفع في الأول",
    mockTitle: "أثليتيكا — مركز قيادة المدرب",
    mockRoster: "قائمة العملاء النشطين",
    mockRosterSub: "14 عميلًا نشطًا هذا الأسبوع",
    mockAdd: "+ إضافة عميل جديد",
    mockClients: [
      { name: "أحمد كريم", plan: "برنامج تضخيم عضلي · الأسبوع 4", badge: "على المسار الصحيح" },
      { name: "سارة محمود", plan: "حرق دهون ولياقة · الأسبوع 2", badge: "متابعة مستحقة" },
      { name: "عمر طارق", plan: "قوة ومرونة · الأسبوع 1", badge: "تم إرسال البرنامج" },
    ],
  },
  stats: [
    { value: "60 مدربًا", label: "مجموعة تجريبية حصرية" },
    { value: "القاهرة والإسماعيلية", label: "مراكز الإطلاق الرئيسية" },
    { value: "احتفظ بـ 100%", label: "احتفظ بأرباحك المباشرة كاملة" },
  ],
  problem: {
    eyebrow: "المشكلة",
    title: "المدربون يديرون أعمالًا حقيقية بأدوات غير مناسبة.",
    sub: "يضطر المدربون الشخصيون إلى تجميع تطبيقات مراسلة عامة وملفات ثابتة لإدارة عملهم بالكامل.",
    cards: [
      {
        title: "فوضى واتساب",
        desc: "تحديثات التدريب وصور المتابعة وإيصالات الدفع وتغييرات المواعيد تضيع داخل محادثات جماعية لا تنتهي.",
      },
      {
        title: "جداول بيانات يدوية",
        desc: "تتبع تقدم العملاء عبر ملفات إكسل منفصلة، يصعب قراءتها على الهاتف وبدون أي تحليل تلقائي.",
      },
      {
        title: "نظام غير منظم",
        desc: "لا توجد لوحة تحكم مركزية ولا تقديم احترافي للبرامج. ملفات PDF المرسلة عبر واتساب تبدو غير احترافية.",
      },
    ],
    closingLead: "يخسر المدربون ساعات كل أسبوع في إدارة الفوضى الإدارية بدلًا من التدريب.",
    closingAccent: "أثليتيكا تستبدل هذه الفوضى.",
  },
  solution: {
    eyebrow: "ميزة أثليتيكا",
    title: "منصة واحدة. كل ما تحتاجه لإدارة عملك في التدريب.",
    sub: "تجمع أثليتيكا إدارة العملاء وبناء برامج التدريب وتتبع التقدم في تطبيق واحد أنيق.",
    beforeTitle: "قبل أثليتيكا (الطريقة التقليدية)",
    before: [
      { label: "مراسلات واتساب", sub: "متابعات متناثرة وملفات ضائعة" },
      { label: "إكسل وجداول البيانات", sub: "تتبع تقدم يدوي وغير متجاوب" },
      { label: "برامج PDF", sub: "صعبة التنفيذ على العملاء في النادي" },
      { label: "تطبيقات التقويم", sub: "غياب دون سجل أو محاسبة" },
    ],
    afterTitle: "بعد أثليتيكا (الطريقة المثلى)",
    after: [
      { label: "مركز العملاء", sub: "شاهد حالة كل عميل وتقدمه في لمحة" },
      { label: "منشئ البرامج", sub: "ابنِ البرامج وعيّنها بنقرة واحدة" },
      { label: "سجلات التقدم", sub: "رسوم بيانية للأوزان والتكرارات وقياسات الجسم" },
      { label: "جدولة ذكية", sub: "إدارة تلقائية للجلسات وتنبيهات المتابعة" },
    ],
  },
  features: {
    eyebrow: "القدرات الأساسية",
    title: "مصممة لطريقة عمل المدربين الفعلية.",
    sub: "صُممت بالتعاون مع مدربين عاملين في مصر والمنطقة العربية.",
    cards: [
      {
        title: "إدارة العملاء",
        desc: "نظّم ملفات العملاء والتاريخ الصحي وحالة الاشتراكات والأهداف في قائمة موحدة واحدة.",
      },
      {
        title: "برمجة التدريب",
        desc: "أنشئ مجموعات تمارين مخصصة بالتكرارات والإيقاع، وقدّم أدلة تدريب تفاعلية مباشرة للعملاء.",
      },
      {
        title: "تتبع التقدم",
        desc: "سجلات تلقائية لقياسات الجسم ورسوم تطور الوزن ومقارنات صور المتابعة.",
      },
      {
        title: "جدولة الجلسات",
        desc: "أدر الجلسات الفردية والحصص الجماعية ومواعيد متابعة العملاء دون رسائل متبادلة لا تنتهي.",
      },
      {
        title: "مراسلة مباشرة",
        desc: "احتفظ بكل محادثات العملاء منظمة داخل أثليتيكا بدلًا من خلط محادثات العمل والشخصية على واتساب.",
      },
      {
        title: "تحليلات المدرب",
        desc: "اكتشف العملاء غير النشطين الذين يحتاجون تحفيزًا، وتابع الاحتفاظ الشهري وإجمالي الإيرادات.",
      },
    ],
  },
  pilot: {
    badge: "فرصة المجموعة المؤسسة",
    title: "نبحث عن أول 60 مدربًا مؤسسًا.",
    sub: "كن جزءًا من المجموعة المؤسسة، وشارك في تشكيل خارطة طريق المنتج، واحصل على أولوية الإعداد ومزايا مؤسس دائمة.",
    points: [
      "خصم 60% على أول سنة سنوية",
      "خط مباشر مع فريق المنتج والهندسة",
      "خصم تجديد 25% مقفول بعد السنة الأولى",
    ],
    cta: "تقدّم بطلب الوصول المبكر",
  },
  pricing: {
    eyebrow: "الأسعار",
    title: "باقات بسيطة تكبر مع عدد عملائك.",
    sub: "المدربون المؤسسون (أول 60) بياخدوا خصم 60% على أول سنة سنوية وخصم تجديد 25% مقفول بعدها. كل باقة بتبدأ بتجربة مجانية 14 يوم — من غير بيانات دفع في الأول.",
    perMonth: "جنيه / شهر",
    clients: (n: number) => `حتى ${n} عميل`,
    foundingYear: (price: string) => `أول سنة للمؤسسين: ${price} جنيه/سنة (خصم 60%)`,
    cta: "احجز مقعد مؤسس",
    plans: [
      { name: "Squad", price: 500, clients: 10, foundingAnnual: "2,400" },
      { name: "Battalion", price: 1000, clients: 25, foundingAnnual: "4,800" },
      { name: "Army", price: 2000, clients: 50, foundingAnnual: "9,600" },
    ],
    note: "الإعلان 7 يناير 2027. باب المؤسسين بيفتح 10 يناير وبيقفل 14 يناير 2027 منتصف الليل بتوقيت القاهرة. عرض المؤسسين للي سجلوا في اللاندنج بس. بعد ما الـ60 مقعد يخلصوا، التسجيل بيكمل في قائمة الانتظار بسعر الإطلاق العادي ونفس التجربة 14 يوم.",
  },
  founding: {
    seatsLeft: (n: number) => `فاضل ${n} مقعد مؤسس`,
    seatsGone: "مقاعد المؤسسين خلصت — قائمة الانتظار مفتوحة",
    waitlistCount: (n: number) => `${n} كوتش مهتم`,
    counterMethod: (landing: number, ahmed: number) =>
      `طريقة الحساب: ${landing} سجلوا في الصفحة دي + ${ahmed} كوتش مهتم/converted من تواصلنا = ${landing + ahmed}. مقاعد المؤسسين للي سجلوا في اللاندنج بس.`,
    closesIn: "باب المؤسسين بيقفل بعد",
    closed: "باب المؤسسين اتقفل",
    days: "يوم", hours: "ساعة", minutes: "دقيقة", seconds: "ثانية",
  },
  about: {
    eyebrow: "عن أثليتيكا",
    title: "ما هي أثليتيكا؟",
    blocks: [
      {
        heading: "ما هي أثليتيكا؟",
        body: "أثليتيكا منصة تشغيل متكاملة لمدربي اللياقة البدنية. تجمع إدارة العملاء وبرمجة التدريب وتتبع التقدم وجدولة الجلسات ومراسلة العملاء في مساحة عمل احترافية واحدة، لتحل محل خليط محادثات واتساب وجداول إكسل وملفات PDF الذي يستخدمه كثير من المدربين اليوم.",
      },
      {
        heading: "لمن صُممت أثليتيكا؟",
        body: "صُممت أثليتيكا للمدربين الشخصيين ومدربي اللياقة عبر الإنترنت وأعمال التدريب في مصر والمنطقة العربية، سواء كنت تدرب عملاءك حضوريًا أو عبر الإنترنت بشكل فردي أو بنموذج مختلط أو في مجموعات.",
      },
      {
        heading: "كيف يعمل الانضمام؟",
        body: "انضم لقائمة الانتظار ببريدك الإلكتروني ورقم واتساب وأجب عن خمسة أسئلة قصيرة حول عملك في التدريب. يحصل مدربو المرحلة التجريبية المؤسسون على وصول مجاني خلال المرحلة التجريبية وأولوية في الإعداد وخط مباشر مع فريق المنتج. لا حاجة لبطاقة ائتمان للانضمام لقائمة الانتظار.",
      },
    ],
  },
  form: {
    badge: "أماكن محدودة للمدربين المؤسسين",
    titleLead: "ما زلت تدير عملاءك",
    titleAccent: "على واتساب وإكسل؟",
    sub: "انضم إلى أول 60 مدربًا يحصلون على وصول مبكر إلى أثليتيكا — المنصة الاحترافية المصممة لمدربين مثلك.",
    stepOf: (current: number, total: number) => `الخطوة ${current} من ${total}`,
    back: "رجوع →",
    nameLabel: "اسمك",
    namePlaceholder: "اسم الكوتش",
    nameError: "من فضلك اكتب اسمك.",
    typeLabel: "أنا عايز",
    typeFounding: "أحجز مقعد مؤسس (خصم 60% أول سنة)",
    typeFoundingClosed: "مقاعد المؤسسين اكتملت",
    typeWaitlist: "أنضم لقائمة الانتظار (سعر الإطلاق العادي)",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "coach@example.com",
    emailError: "من فضلك أدخل بريدًا إلكترونيًا صحيحًا (مثال: coach@example.com).",
    whatsappLabel: "رقم واتساب",
    whatsappPlaceholder: "+20 1XX XXX XXXX",
    whatsappError: "من فضلك أدخل رقم واتساب صحيحًا مع كود الدولة.",
    whatsappHint: "سنرسل دعوة الوصول المبكر إليك مباشرة على واتساب.",
    continue: "المتابعة إلى الأسئلة",
    privacy: "🔒 لا رسائل مزعجة أبدًا. سرية تامة. لا حاجة لبطاقة ائتمان.",
    submitting: "جارٍ إرسال بياناتك...",
    submitError: "حدث خطأ أثناء حفظ مكانك. من فضلك حاول مرة أخرى.",
    doneBadge: "✓ تم تأكيد التسجيل",
    doneTitle: "تم الحجز! 🎉",
    doneBody: (email: string, seat: number | null) =>
      seat
        ? `المقعد المؤسس رقم ${seat} محجوز لـ ${email} بخصم 60% على أول سنة وخصم تجديد 25% مقفول. شوف إيميل التأكيد في بريدك.`
        : `أنت في قائمة الانتظار (${email}) بسعر الإطلاق العادي وتجربة 14 يوم. شوف إيميل التأكيد في بريدك.`,
    doneNote:
      "عندك سؤال؟ كلمنا واتساب. باب المؤسسين بيقفل 14 يناير 2027 منتصف الليل بتوقيت القاهرة.",
    questions: [
      {
        id: "clients_count",
        label: "كم عدد العملاء الذين تدربهم حاليًا؟",
        options: [
          { value: "1–5 clients", label: "1–5 عملاء" },
          { value: "6–15 clients", label: "6–15 عميلًا" },
          { value: "16–30 clients", label: "16–30 عميلًا" },
          { value: "30+ clients", label: "أكثر من 30 عميلًا" },
        ],
      },
      {
        id: "current_tools",
        label: "ما الأدوات التي تستخدمها حاليًا لإدارة عملك في التدريب؟",
        options: [
          { value: "WhatsApp only", label: "واتساب فقط" },
          { value: "WhatsApp + Excel / Google Sheets", label: "واتساب + إكسل / جداول جوجل" },
          {
            value: "Another coaching app (Trainerize, TrueCoach, etc.)",
            label: "تطبيق تدريب آخر (Trainerize أو TrueCoach وغيرهما)",
          },
          {
            value: "Nothing — I manage it manually in my head",
            label: "لا شيء — أدير كل شيء بنفسي دون أدوات",
          },
        ],
      },
      {
        id: "biggest_pain",
        label: "ما أكبر تحدٍّ يواجهك يوميًا كمدرب؟",
        options: [
          {
            value: "Tracking client progress is too manual & fragmented",
            label: "تتبع تقدم العملاء يدوي ومشتت أكثر من اللازم",
          },
          {
            value: "Client communication & check-ins are scattered everywhere",
            label: "تواصل العملاء والمتابعات متناثرة في كل مكان",
          },
          {
            value: "Building and sending workout programs takes too long",
            label: "بناء برامج التدريب وإرسالها يستغرق وقتًا طويلًا",
          },
          {
            value: "Looking unprofessional with current tools & PDFs",
            label: "الظهور بشكل غير احترافي بالأدوات الحالية وملفات PDF",
          },
        ],
      },
      {
        id: "coaching_type",
        label: "ما نوع التدريب الذي تقدمه؟",
        options: [
          { value: "In-person personal training", label: "تدريب شخصي حضوري" },
          { value: "Online 1-on-1 coaching", label: "تدريب فردي عبر الإنترنت" },
          { value: "Hybrid (both in-person & online)", label: "مختلط (حضوري وعبر الإنترنت)" },
          { value: "Group training / Bootcamps", label: "تدريب جماعي / معسكرات تدريبية" },
        ],
      },
      {
        id: "would_try_tool",
        label: "إذا وفرت لك أثليتيكا ساعات كل أسبوع، هل ستعتمدها؟",
        options: [
          {
            value: "Yes — I'm actively looking for a better system",
            label: "نعم — أبحث فعليًا عن نظام أفضل",
          },
          {
            value: "Yes — but I want to see the pilot demo first",
            label: "نعم — لكن أريد رؤية العرض التجريبي أولًا",
          },
          { value: "Maybe — depending on pricing", label: "ربما — حسب السعر" },
          { value: "No — I'm content with my current setup", label: "لا — راضٍ عن إعدادي الحالي" },
        ],
      },
    ],
  },
  faq: {
    eyebrow: "لديك أسئلة؟",
    title: "الأسئلة الشائعة",
    sub: "كل ما تحتاج معرفته عن الانضمام إلى مجموعة أثليتيكا التجريبية.",
    items: [
      {
        q: "ما هي أثليتيكا ولمن صُممت؟",
        a: "أثليتيكا منصة تشغيل متكاملة مصممة خصيصًا لمدربي اللياقة البدنية والمدربين الشخصيين ورواد أعمال اللياقة عبر الإنترنت في مصر والمنطقة العربية. تحل محل الأدوات المشتتة مثل واتساب وإكسل وملفات PDF بمساحة عمل احترافية واحدة لإدارة العملاء وبرمجة التدريب وتتبع التقدم والجدولة.",
      },
      {
        q: "كيف يعمل برنامج المرحلة التجريبية للمؤسسين؟",
        a: "المرحلة التجريبية محدودة بـ 60 مدربًا مؤسسًا. كمدرب في المرحلة التجريبية تحصل على وصول مجاني بالكامل إلى المنصة خلال هذه المرحلة، وخط مباشر مع فريق المنتج المؤسس لتشكيل أولويات المميزات، ومزايا مدرب مؤسس دائمة عند الإطلاق العام رسميًا.",
      },
      {
        q: "هل أثليتيكا متاحة بالعربية؟",
        a: "نعم — هذه الصفحة وقائمة الانتظار متاحتان بالعربية والإنجليزية، والعربية محور أساسي فيما نبنيه لمدربي مصر والمنطقة العربية. وسيساعد مدربو المرحلة التجريبية في تشكيل كيفية عملها داخل المنتج.",
      },
      {
        q: "هل يمكنني استيراد سجلات العملاء وخطط التدريب الحالية من إكسل؟",
        a: "نعم. سيساعد فريقنا مدربي المرحلة التجريبية على استيراد قوائم العملاء وقوالب التمارين وجداول التدريب الحالية مباشرة إلى أثليتيكا أثناء الإعداد حتى لا تفقد أي سجل لعملائك.",
      },
      {
        q: "كيف تُحمى بيانات عملائي؟",
        a: "أمن بياناتك وسرية عملائك أولوية قصوى. نستخدم بيانات التواصل الخاصة بك فقط لإدارة مكانك في قائمة الانتظار وإعداد المرحلة التجريبية، ولا نبيع معلوماتك أو نشاركها مع أطراف ثالثة أبدًا.",
      },
      {
        q: "كم ستكلف أثليتيكا بعد المرحلة التجريبية؟",
        a: "سيحصل مدربو المرحلة التجريبية على أسعار مدرب مؤسس حصرية مدى الحياة عند إطلاق الاشتراكات التجارية. ولا حاجة لبطاقة ائتمان للانضمام إلى قائمة الانتظار.",
      },
    ],
  },
  footer: {
    tagline: "حيث يبني مدربو اللياقة أعمالًا حقيقية.",
    product: "المنتج",
    features: "المميزات",
    beforeAfter: "قبل وبعد",
    pilotProgram: "المرحلة التجريبية",
    faq: "الأسئلة الشائعة",
    regions: "المناطق",
    regionList: [
      "🇪🇬 مصر (القاهرة والإسماعيلية)",
      "🇸🇦 السعودية",
      "🇦🇪 الإمارات",
      "🇯🇴 الأردن",
    ],
    connect: "تواصل معنا",
    privacyPolicy: "سياسة الخصوصية",
    deleteAccount: "حذف الحساب",
    whatsapp: "واتساب",
    rights: (year: number) =>
      `© ${year} أثليتيكا. جميع الحقوق محفوظة. صُنعت لمدربي المنطقة العربية.`,
    logoAlt: "شعار أثليتيكا",
  },
  notFound: {
    title: "الصفحة غير موجودة",
    body: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
    home: "العودة إلى الرئيسية",
  },
  counter: {
    live: "مباشر",
    heroLabel: (count: number) => `${count} كوتش في قائمة الانتظار`,
    closingLabel: "عدد الكوتشات في قائمة الانتظار",
    closingLineLead: "شغل الكوتشينج بتاعك يستاهل",
    closingLineAccent: "مكان واحد.",
    foundingTitle: "كن من أوائل الكوتشات اللي يدخلوا.",
    foundingBody:
      "دفعة المدربين المؤسسين بتتكوّن دلوقتي. سجّل في قائمة الانتظار وشارك في بناء المنصة المصممة للكوتشات في مصر والمنطقة العربية.",
    cta: "سجّل في قائمة الانتظار",
  },
  stickyCta: {
    join: "احجز مقعدك المؤسس",
    note: "تجربة 14 يوم · من غير بيانات دفع في الأول",
  },
};

export const copy: Record<Locale, Copy> = { en, ar };
