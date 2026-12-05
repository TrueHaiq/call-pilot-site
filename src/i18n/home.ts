import type { Locale } from "./ui";

export type Tone = "amber" | "blue" | "violet" | "green" | "slate";
export type StatementPart = string | { icon: "phone" | "chat" | "sparkle" | "database" } | { br: true };

const he = {
  meta: {
    title: "CallPilot | תקשורת לקוחות חכמה, שנבנתה לישראל",
    description:
      "סוכני AI שעונים לשיחות ולהודעות בעברית אמיתית, ומרכזים כל לקוח וכל שיחה במקום אחד. מספר ישראלי, מחירים בשקלים ותמיכה בעברית.",
  },
  nav: {
    label: "ראשי",
    links: [
      { label: "מוצר", href: "#features" },
      { label: "איך זה עובד", href: "#how-it-works" },
      { label: "מחירים", href: "#pricing" },
      { label: "שאלות נפוצות", href: "#faq" },
    ],
    cta: "תאמו הדגמה",
    menu: "תפריט",
    close: "סגירה",
    home: "CallPilot, לעמוד הבית",
  },
  hero: {
    tag: "חדש",
    badge: "סוכני AI עכשיו גם בווטסאפ",
    title: ["תקשורת לקוחות חכמה,", "שנבנתה לישראל."],
    sub: "סוכני AI שעונים לשיחות ולהודעות בעברית אמיתית, ומרכזים כל לקוח וכל שיחה במקום אחד.",
    primary: "תאמו הדגמה",
    secondary: "לצפייה במחירים",
    productLabel: "תצוגה של דשבורד CallPilot",
  },
  app: {
    greeting: "בוקר טוב, מרפאות השרון",
    date: "יום שלישי, 11 בנובמבר",
    search: "חיפוש לקוח או שיחה",
    newAgent: "סוכן חדש +",
    nav: ["לוח בקרה", "שיחות", "הודעות", "לקוחות", "סוכני AI", "אוטומציות", "דוחות"],
    kpis: [
      { label: "שיחות היום", value: "248", meta: "12% יותר מאתמול" },
      { label: "טופלו ע״י AI", value: "87%", meta: "מכלל השיחות" },
      { label: "זמן מענה ממוצע", value: "0.8 שנ׳", meta: "ללא המתנה" },
      { label: "תורים שנקבעו", value: "64", meta: "18+ מאתמול" },
    ],
    chart: { title: "שיחות לפי שעה", now: "עכשיו", hours: ["08:00", "11:00", "15:00", "19:00"] },
    live: {
      title: "שיחות פעילות",
      all: "הצג הכול",
      rows: [
        { initial: "ד", name: "דנה לוי", meta: "קביעת תור לרופא", status: "בשיחה", tone: "amber" as Tone },
        { initial: "י", name: "יוסי כהן", meta: "שאלה על הפניה בווטסאפ", status: "עונה AI", tone: "blue" as Tone },
        { initial: "מ", name: "מיכל אברהם", meta: "בקשה לביטול תור", status: "אצל נציג", tone: "slate" as Tone },
      ],
    },
  },
  floats: {
    call: { title: "שיחה נכנסת", meta: "דנה לוי, מטופלת קיימת", chip: "סוכן AI עונה" },
    whatsapp: { title: "אישור נשלח בווטסאפ", meta: "לפני 4 שניות", message: "התור שלך נקבע ליום שלישי בעשר וחצי. נתראה במרפאה!" },
    summary: {
      title: "סיכום שיחה",
      meta: "נוצר אוטומטית",
      text: "מטופלת קיימת, ביקשה תור לבדיקה תקופתית. ביקשה תזכורת יום לפני.",
      tags: ["תור נקבע", "בדיקה תקופתית"],
    },
    crm: { title: "כרטיס הלקוח עודכן", meta: "Fireberry, לפני רגע", fields: ["טלפון", "תור", "סיכום"] },
  },
  statement: {
    // Text and channel icons in reading order; icons sit between the words (Figma "Statement").
    parts: [
      "הלקוחות שלכם מתקשרים",
      { icon: "phone" },
      "כותבים בווטסאפ",
      { icon: "chat" },
      { br: true },
      "ומחכים לתשובה. הסוכן עונה לכולם בעברית,",
      { br: true },
      "מסכם כל שיחה",
      { icon: "sparkle" },
      "ומעדכן את המערכת",
      { icon: "database" },
      { br: true },
      "והצוות שלכם מטפל רק במה שצריך אדם.",
    ] as StatementPart[],
  },
  works: {
    label: "מתחבר למערכות שאתם כבר עובדים איתן",
    names: ["Fireberry", "Priority", "monday.com", "Google Calendar", "Outlook", "WhatsApp"],
  },
  features: {
    title: ["סוכן אחד לכל ערוץ.", "מקום אחד לכל לקוח."],
    sub: "הסוכן עונה, מבין ומסכם. אתם רואים הכול ומחליטים מתי להיכנס.",
    hebrew: {
      title: "מדבר עברית אמיתית",
      desc: "סלנג, קטיעות, שמות וכתובות, ומעבר לאנגלית באמצע משפט. הסוכן מבין ועונה כמו נציג ותיק.",
      live: "שיחה חיה, 00:42",
      customer: "לקוח",
      agent: "הסוכן",
      lines: [
        { from: "customer", text: "אהלן, יש לכם משהו מחר אחה״צ?" },
        { from: "agent", text: "יש מחר בארבע או בחמש וחצי. מה מתאים לך?" },
        { from: "customer", text: "ארבע סבבה, תודה" },
      ],
    },
    timeline: {
      title: "כל שיחה במקום אחד",
      desc: "שיחות, וואטסאפ והודעות על ציר זמן אחד לכל לקוח, עם סיכום לכל שיחה.",
      customer: { initials: "דל", name: "דנה לוי", meta: "לקוחה קיימת, 4 שיחות" },
      events: [
        { tone: "blue" as Tone, title: "שיחה נכנסת", meta: "נקבע טיפול תקופתי", time: "לפני 6 דק׳" },
        { tone: "violet" as Tone, title: "סיכום נשמר", meta: "עודכן במערכת אוטומטית", time: "לפני 5 דק׳" },
        { tone: "green" as Tone, title: "אישור נשלח בווטסאפ", meta: "דנה אישרה הגעה", time: "לפני 4 דק׳" },
        { tone: "amber" as Tone, title: "תזכורת מתוזמנת", meta: "יום לפני התור", time: "מחר" },
      ],
    },
    automation: {
      title: "עבודה שמסיימת את עצמה",
      desc: "בסוף כל שיחה: סיכום, עדכון במערכת והודעת המשך ללקוח. בלי שמישהו יזכור לעשות את זה.",
      steps: [
        { label: "השיחה הסתיימה", done: true },
        { label: "סיכום נכתב", done: true },
        { label: "כרטיס הלקוח עודכן", done: true },
        { label: "שולח אישור בווטסאפ", done: false },
      ],
      now: "עכשיו",
      done: "בוצע",
    },
    israel: {
      title: "בנוי לישראל",
      desc: "מספרים ישראליים, מחירים בשקלים וצוות שמדבר עברית. פרטיות לפי החוק הישראלי.",
      numberLabel: "המספר החדש שלכם",
      number: "03-7654321",
      status: "פעיל ומקבל שיחות",
      chips: ["פרטיות לפי החוק", "חשבונית מס", "מחירים בש״ח", "תמיכה בעברית"],
    },
    control: {
      title: "אתם בשליטה",
      desc: "הסוכן עונה רק מתוך הידע שאישרתם, וכשהוא לא בטוח מעביר לצוות עם ההקשר.",
      agent: "הסוכן",
      message: "את זה אני רוצה לבדוק עם הצוות. מעביר אותך לנציגה.",
      handoff: "הועבר ליעל, צוות שירות",
      handoffMeta: "עם סיכום השיחה עד עכשיו",
      handoffInitials: "יכ",
      now: "עכשיו",
      knowledge: "ידע מאושר",
      knowledgeValue: "42 מסמכים",
    },
    carouselLabel: "יכולות המוצר",
  },
  how: {
    title: "מתחילים בשלושה צעדים",
    sub: "את הסוכן הראשון אנחנו בונים איתכם, על השאלות שהלקוחות שלכם באמת שואלים.",
    stepLabel: "שלב",
    steps: {
      number: {
        title: "מקבלים מספר",
        desc: "בוחרים מספר ישראלי, והוא מוכן לקבל שיחות.",
        pick: "בחרו מספר",
        available: "3 זמינים",
        selected: "נבחר",
        options: [
          { number: "03-7654321", area: "תל אביב" },
          { number: "02-6543210", area: "ירושלים" },
          { number: "04-8765432", area: "חיפה" },
        ],
        forward: "יש לכם כבר מספר? אפשר להפנות אותו.",
      },
      build: {
        title: "בונים את הסוכן יחד",
        desc: "מהידע שלכם: שאלות נפוצות, מחירים ושעות. אתם מאשרים כל תשובה.",
        label: "ידע מאושר",
        progress: "3 מתוך 4",
        sources: [
          { name: "שאלות נפוצות", status: "מאושר", done: true },
          { name: "מחירון ושירותים", status: "מאושר", done: true },
          { name: "שעות פתיחה", status: "מאושר", done: true },
          { name: "מדיניות ביטולים", status: "ממתין לאישור", done: false },
        ],
      },
      answer: {
        title: "הסוכן עונה",
        desc: "לשיחות ולהודעות, מסכם כל שיחה ומעדכן את הלקוח הנכון.",
        caller: "דנה לוי",
        callerInitials: "דל",
        callerMeta: "שיחה נכנסת, 01:12",
        agent: "הסוכן",
        line: "קבעתי לך ליום חמישי בעשר. אישור נשלח בווטסאפ.",
        saved: "הסיכום נשמר בכרטיס הלקוח",
      },
    },
  },
  pricing: {
    title: "מחירים פשוטים, בשקלים",
    sub: "משלמים לפי משתמש ולפי השימוש בסוכן. דשבורד הלקוחות והמשך בווטסאפ כלולים בכל תוכנית.",
    subShort: "לפי משתמש ולפי השימוש בסוכן.",
    perUser: "למשתמש לחודש",
    recommended: "מומלץ",
    switcher: "בחירת תוכנית",
    plans: [
      {
        id: "start",
        name: "התחלה",
        desc: "לעסק שרוצה שכל שיחה תיענה, מהיום הראשון.",
        price: "₪169",
        usage: "דקות נוספות לפי שימוש",
        cta: "תאמו הדגמה",
        intro: "",
        features: ["מספר ישראלי", "סוכן AI לשיחות נכנסות", "וואטסאפ והודעות SMS", "דשבורד לקוחות וסיכומי שיחות", "200 דקות סוכן בחודש", "ממשתמש אחד"],
        highlight: false,
      },
      {
        id: "growth",
        name: "צמיחה",
        desc: "לצוותים שמחברים את הסוכן למערכות שלהם.",
        price: "₪289",
        usage: "דקות נוספות לפי שימוש",
        cta: "תאמו הדגמה",
        intro: "הכול בהתחלה, ועוד:",
        features: ["בונים איתכם את הסוכן הראשון", "שיחות יוצאות", "אוטומציות אחרי כל שיחה", "חיבור למערכות CRM", "1,000 דקות סוכן בחודש", "מינימום 3 משתמשים"],
        highlight: true,
      },
      {
        id: "enterprise",
        name: "ארגונים",
        desc: "לארגונים עם דרישות אבטחה, נפח שיחות גבוה והתאמות.",
        price: "בהתאמה",
        usage: "לפי היקף ודרישות",
        cta: "דברו איתנו",
        intro: "הכול בצמיחה, ועוד:",
        features: ["כניסה מאובטחת (SSO)", "בחירת מיקום הנתונים", "התחייבות לזמינות (SLA)", "מנהל לקוח ייעודי", "חבילת דקות לפי נפח", "15 משתמשים ומעלה"],
        highlight: false,
      },
    ],
  },
  faq: {
    title: "שאלות נפוצות",
    sub: "לא מצאתם תשובה? בהדגמה נענה על הכול, עם הסוכן מול העיניים.",
    cta: "תאמו הדגמה",
    items: [
      {
        q: "מה קורה כשהסוכן לא יודע את התשובה?",
        a: "הוא לא ממציא. הסוכן עונה רק מתוך הידע שאישרתם, וכשאין לו תשובה הוא אומר שהוא בודק ומעביר לנציג עם סיכום השיחה עד אותו רגע. הלקוח לא צריך לחזור על עצמו.",
      },
      {
        q: "הסוכן באמת מבין עברית?",
        a: "כן. הוא נבנה ונבדק על שיחות אמיתיות בעברית: סלנג, שמות, כתובות, קטיעות ומעבר לאנגלית באמצע משפט. בהדגמה תשמעו אותו בעצמכם.",
      },
      {
        q: "צריך להחליף את מערכת הטלפוניה?",
        a: "לא. מספר ישראלי כלול בשירות. אם יש לכם מספר קיים, נבדוק איתכם איך להפנות אותו לסוכן.",
      },
      {
        q: "כמה זמן לוקח להתחיל?",
        a: "את הסוכן הראשון אנחנו בונים איתכם מתוך הידע שלכם, ואתם מאשרים כל תשובה לפני שהוא מדבר עם לקוחות.",
      },
      {
        q: "אפשר לחבר את זה למערכות שלנו?",
        a: "כן. יש חיבור ל־Fireberry, ‏Priority ו־monday.com וליומני Google ו־Outlook. כל שיחה נשמרת גם בדשבורד הלקוחות.",
      },
      {
        q: "איך נשמר המידע של הלקוחות שלנו?",
        a: "המערכת בנויה לפי חוק הגנת הפרטיות ותיקון 13: הודעה על הקלטה בתחילת כל שיחה, שליטה בזמן השמירה ומחיקה לפי בקשה.",
        link: { label: "למדיניות הפרטיות", href: "privacy" },
      },
    ],
  },
  final: {
    title: ["נבנה איתכם", "את הסוכן הראשון."],
    sub: "בהדגמה נבנה סוכן על השאלות האמיתיות של הלקוחות שלכם, בעברית.",
    primary: "תאמו הדגמה",
    secondary: "לצפייה במחירים",
  },
  footer: {
    columns: [
      {
        title: "מוצר",
        links: [
          { label: "סוכני AI לשיחות", href: "#features" },
          { label: "וואטסאפ והודעות", href: "#features" },
          { label: "דשבורד לקוחות", href: "#features" },
          { label: "אוטומציות", href: "#features" },
        ],
      },
      {
        title: "חברה",
        links: [
          { label: "אודות", href: null },
          { label: "צרו קשר", href: "#demo" },
          { label: "מחירים", href: "#pricing" },
        ],
      },
      {
        title: "משפטי",
        links: [
          { label: "מדיניות פרטיות", href: "privacy" },
          { label: "הצהרת נגישות", href: null },
          { label: "תנאי שימוש", href: "terms" },
          { label: "מדיניות עוגיות", href: "privacy#cookies" },
        ],
      },
    ],
    copyright: "© 2026 CallPilot",
  },
};

export type FooterLink = { label: string; href: string | null };
export type HomeContent = Omit<typeof he, "footer"> & {
  footer: { columns: { title: string; links: FooterLink[] }[]; copyright: string };
};

const en: HomeContent = {
  meta: {
    title: "CallPilot | Smart customer communication, built for Israel",
    description:
      "AI agents that answer calls and messages in real Hebrew, and keep every customer and conversation in one place. Israeli numbers, shekel pricing, Hebrew-speaking support.",
  },
  nav: {
    label: "Main",
    links: [
      { label: "Product", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Book a demo",
    menu: "Menu",
    close: "Close",
    home: "CallPilot home",
  },
  hero: {
    tag: "New",
    badge: "AI agents now on WhatsApp",
    title: ["Smart customer communication,", "built for Israel."],
    sub: "AI agents answer calls and messages in real Hebrew, and bring every customer and conversation into one place.",
    primary: "Book a demo",
    secondary: "See pricing",
    productLabel: "Preview of the CallPilot dashboard",
  },
  app: {
    greeting: "Good morning, Sharon Clinics",
    date: "Tuesday, 11 November",
    search: "Search a customer or call",
    newAgent: "+ New agent",
    nav: ["Dashboard", "Calls", "Messages", "Customers", "AI agents", "Automations", "Reports"],
    kpis: [
      { label: "Calls today", value: "248", meta: "12% more than yesterday" },
      { label: "Handled by AI", value: "87%", meta: "of all calls" },
      { label: "Avg. answer time", value: "0.8s", meta: "No waiting" },
      { label: "Bookings made", value: "64", meta: "+18 since yesterday" },
    ],
    chart: { title: "Calls by hour", now: "Now", hours: ["08:00", "11:00", "15:00", "19:00"] },
    live: {
      title: "Live conversations",
      all: "View all",
      rows: [
        { initial: "D", name: "Dana Levi", meta: "Booking a doctor visit", status: "On call", tone: "amber" },
        { initial: "Y", name: "Yossi Cohen", meta: "Referral question on WhatsApp", status: "AI replying", tone: "blue" },
        { initial: "M", name: "Michal Avraham", meta: "Cancelling a visit", status: "With an agent", tone: "slate" },
      ],
    },
  },
  floats: {
    call: { title: "Incoming call", meta: "Dana Levi, returning patient", chip: "AI agent answering" },
    whatsapp: { title: "Confirmation sent on WhatsApp", meta: "4 seconds ago", message: "You're booked for Tuesday at 10:30. See you at the clinic!" },
    summary: {
      title: "Call summary",
      meta: "Written automatically",
      text: "Returning patient, asked for a routine check-up. Wants a reminder the day before.",
      tags: ["Booked", "Routine check-up"],
    },
    crm: { title: "Customer record updated", meta: "Fireberry, just now", fields: ["Phone", "Booking", "Summary"] },
  },
  statement: {
    parts: [
      "Your customers call",
      { icon: "phone" },
      "and WhatsApp",
      { icon: "chat" },
      { br: true },
      "and wait. The agent answers them in Hebrew,",
      { br: true },
      "sums up each call",
      { icon: "sparkle" },
      "and updates your CRM",
      { icon: "database" },
      { br: true },
      "so your team only handles what needs a person.",
    ],
  },
  works: {
    label: "Works with the tools you already use",
    names: ["Fireberry", "Priority", "monday.com", "Google Calendar", "Outlook", "WhatsApp"],
  },
  features: {
    title: ["One agent on every channel.", "One place for every customer."],
    sub: "The agent answers, understands and summarises. You see everything and decide when to step in.",
    hebrew: {
      title: "Speaks real Hebrew",
      desc: "Slang, interruptions, names, addresses and switching to English mid-sentence. It understands and answers like a seasoned rep.",
      live: "Live call, 00:42",
      customer: "Customer",
      agent: "Agent",
      lines: [
        { from: "customer", text: "אהלן, יש לכם משהו מחר אחה״צ?" },
        { from: "agent", text: "יש מחר בארבע או בחמש וחצי. מה מתאים לך?" },
        { from: "customer", text: "ארבע סבבה, תודה" },
      ],
    },
    timeline: {
      title: "Every conversation in one place",
      desc: "Calls, WhatsApp and SMS on one timeline per customer, with a summary for every call.",
      customer: { initials: "DL", name: "Dana Levi", meta: "Returning customer, 4 calls" },
      events: [
        { tone: "blue", title: "Incoming call", meta: "Service booked", time: "6 min ago" },
        { tone: "violet", title: "Summary saved", meta: "Synced automatically", time: "5 min ago" },
        { tone: "green", title: "WhatsApp confirmation", meta: "Dana confirmed", time: "4 min ago" },
        { tone: "amber", title: "Reminder scheduled", meta: "The day before", time: "Tomorrow" },
      ],
    },
    automation: {
      title: "Work that finishes itself",
      desc: "After every call: a summary, an updated record and a follow-up to the customer. Nobody has to remember.",
      steps: [
        { label: "Call ended", done: true },
        { label: "Summary written", done: true },
        { label: "Customer record updated", done: true },
        { label: "Sending WhatsApp confirmation", done: false },
      ],
      now: "Now",
      done: "Done",
    },
    israel: {
      title: "Built for Israel",
      desc: "Israeli numbers, shekel pricing and a Hebrew-speaking team. Privacy under Israeli law.",
      numberLabel: "Your new number",
      number: "03-7654321",
      status: "Live and taking calls",
      chips: ["Israeli privacy law", "Tax invoices", "Prices in ₪", "Hebrew support"],
    },
    control: {
      title: "You stay in control",
      desc: "The agent only answers from knowledge you approved, and hands off to your team with context when it isn't sure.",
      agent: "Agent",
      message: "I'd like to check that with the team. Transferring you now.",
      handoff: "Handed to Yael, support",
      handoffMeta: "With the call summary so far",
      handoffInitials: "YK",
      now: "Now",
      knowledge: "Approved knowledge",
      knowledgeValue: "42 documents",
    },
    carouselLabel: "Product capabilities",
  },
  how: {
    title: "Start in three steps",
    sub: "We build your first agent with you, on the questions your customers actually ask.",
    stepLabel: "Step",
    steps: {
      number: {
        title: "Get a number",
        desc: "Pick an Israeli number and it's ready to take calls.",
        pick: "Choose a number",
        available: "3 available",
        selected: "Selected",
        options: [
          { number: "03-7654321", area: "Tel Aviv" },
          { number: "02-6543210", area: "Jerusalem" },
          { number: "04-8765432", area: "Haifa" },
        ],
        forward: "Already have a number? You can forward it.",
      },
      build: {
        title: "Build the agent together",
        desc: "From your own knowledge: FAQs, prices and hours. You approve every answer.",
        label: "Approved knowledge",
        progress: "3 of 4",
        sources: [
          { name: "FAQs", status: "Approved", done: true },
          { name: "Price list", status: "Approved", done: true },
          { name: "Opening hours", status: "Approved", done: true },
          { name: "Cancellation policy", status: "Awaiting approval", done: false },
        ],
      },
      answer: {
        title: "The agent answers",
        desc: "Calls and messages, with a summary for every call on the right customer.",
        caller: "Dana Levi",
        callerInitials: "DL",
        callerMeta: "Incoming call, 01:12",
        agent: "Agent",
        line: "You're booked for Thursday at 10. Confirmation sent on WhatsApp.",
        saved: "Summary saved to the customer record",
      },
    },
  },
  pricing: {
    title: "Simple pricing, in shekels",
    sub: "Pay per user and for agent usage. The customer dashboard and WhatsApp follow-up are in every plan.",
    subShort: "Per user, plus agent usage.",
    perUser: "per user / month",
    recommended: "Recommended",
    switcher: "Choose a plan",
    plans: [
      {
        id: "start",
        name: "Starter",
        desc: "For a business that wants every call answered, from day one.",
        price: "₪169",
        usage: "Extra minutes billed by usage",
        cta: "Book a demo",
        intro: "",
        features: ["Israeli number", "AI agent for inbound calls", "WhatsApp and SMS", "Customer dashboard and call summaries", "200 agent minutes a month", "From one user"],
        highlight: false,
      },
      {
        id: "growth",
        name: "Growth",
        desc: "For teams connecting the agent to their systems.",
        price: "₪289",
        usage: "Extra minutes billed by usage",
        cta: "Book a demo",
        intro: "Everything in Starter, plus:",
        features: ["We build your first agent with you", "Outbound calls", "Automations after every call", "CRM integrations", "1,000 agent minutes a month", "Minimum 3 users"],
        highlight: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        desc: "For organisations with security needs, high call volume and custom work.",
        price: "Custom",
        usage: "Based on volume and requirements",
        cta: "Talk to us",
        intro: "Everything in Growth, plus:",
        features: ["Single sign-on (SSO)", "Choice of data location", "Uptime commitment (SLA)", "Dedicated account manager", "Volume minute package", "15 users and up"],
        highlight: false,
      },
    ],
  },
  faq: {
    title: "Questions",
    sub: "Didn't find your answer? We'll cover everything in the demo, with the agent in front of you.",
    cta: "Book a demo",
    items: [
      {
        q: "What happens when the agent doesn't know the answer?",
        a: "It doesn't make things up. The agent only answers from knowledge you approved. When it has no answer, it says it will check and hands off to a person with the summary so far, so the customer never repeats themselves.",
      },
      {
        q: "Does the agent really understand Hebrew?",
        a: "Yes. It's built and tested on real Hebrew calls: slang, names, addresses, interruptions and switching to English mid-sentence. You'll hear it yourself in the demo.",
      },
      {
        q: "Do we need to replace our phone system?",
        a: "No. An Israeli number is included. If you have an existing number, we'll work out with you how to forward it to the agent.",
      },
      {
        q: "How long does it take to start?",
        a: "We build the first agent with you from your own knowledge, and you approve every answer before it talks to customers.",
      },
      {
        q: "Can it connect to our systems?",
        a: "Yes. It connects to Fireberry, Priority and monday.com, and to Google and Outlook calendars. Every call is also kept in the customer dashboard.",
      },
      {
        q: "How is our customers' data handled?",
        a: "The system is built for Israeli privacy law, including Amendment 13: a recording notice at the start of every call, control over retention, and deletion on request.",
        link: { label: "Read our privacy policy", href: "privacy" },
      },
    ],
  },
  final: {
    title: ["We'll build your", "first agent with you."],
    sub: "In the demo we build an agent on your customers' real questions, in Hebrew.",
    primary: "Book a demo",
    secondary: "See pricing",
  },
  footer: {
    columns: [
      {
        title: "Product",
        links: [
          { label: "AI voice agents", href: "#features" },
          { label: "WhatsApp and SMS", href: "#features" },
          { label: "Customer dashboard", href: "#features" },
          { label: "Automations", href: "#features" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: null },
          { label: "Contact", href: "#demo" },
          { label: "Pricing", href: "#pricing" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy policy", href: "privacy" },
          { label: "Accessibility statement", href: null },
          { label: "Terms of use", href: "terms" },
          { label: "Cookie policy", href: "privacy#cookies" },
        ],
      },
    ],
    copyright: "© 2026 CallPilot",
  },
};

export const home: Record<Locale, HomeContent> = { he, en };
