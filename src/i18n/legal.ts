import type { Locale } from "./ui";

/**
 * Legal documents (privacy policy, terms of use, accessibility statement), one entry per locale.
 * A body block is a paragraph or a bullet list. Inside text:
 * - [label](privacy), [label](terms) or [label](accessibility) links to another legal page in the same locale;
 * - {{...}} is a placeholder for a company detail still to fill in. It renders highlighted
 *   so it can't ship unnoticed: search this file for "{{" before launch.
 */
export type LegalBlock = string | { list: string[] };
export interface LegalSection {
  id: string;
  title: string;
  body: LegalBlock[];
}
export interface LegalDoc {
  meta: { title: string; description: string };
  title: string;
  lead: string;
  updated: string;
  /** ISO date of the update, for <time datetime>. */
  updatedIso: string;
  summary: string[];
  sections: LegalSection[];
}
export type LegalSlug = "privacy" | "terms" | "accessibility";

export const legalUi = {
  he: {
    docsLabel: "מסמכים משפטיים",
    tabs: { privacy: "מדיניות פרטיות", terms: "תנאי שימוש", accessibility: "הצהרת נגישות" },
    updated: "עודכן לאחרונה",
    toc: "בעמוד זה",
    summary: "בקצרה",
    summaryNote: "הסיכום נועד לנוחות בלבד. הנוסח המלא שלמטה הוא הקובע.",
    questions: "שאלות על המסמך?",
    questionsSub: "כתבו לנו ונחזור אליכם.",
    contact: "צרו קשר",
  },
  en: {
    docsLabel: "Legal documents",
    tabs: { privacy: "Privacy policy", terms: "Terms of use", accessibility: "Accessibility" },
    updated: "Last updated",
    toc: "On this page",
    summary: "In short",
    summaryNote: "This summary is for convenience only. The full text below is what applies.",
    questions: "Questions about this document?",
    questionsSub: "Write to us and we'll get back to you.",
    contact: "Contact us",
  },
} satisfies Record<Locale, Record<string, unknown>>;

/* ------------------------------------------------------------------ */
/* Privacy policy. Based on the previous site's policy (14 March 2026), */
/* extended for data processed on behalf of customers and Amendment 13. */
/* ------------------------------------------------------------------ */

const privacyHe: LegalDoc = {
  meta: {
    title: "מדיניות פרטיות | CallPilot",
    description: "איך CallPilot אוספת, משתמשת, שומרת ומאבטחת מידע אישי של משתמשי האתר והשירות, ושל מי שמתקשר עם הלקוחות שלנו.",
  },
  title: "מדיניות פרטיות",
  lead: "איך אנחנו אוספים, משתמשים, שומרים ומאבטחים מידע אישי של משתמשי האתר והשירות.",
  updated: "12 בדצמבר 2026",
  updatedIso: "2026-12-12",
  summary: [
    "אנחנו אוספים פרטי קשר, נתוני שימוש והמידע שאתם מזינים למערכת, ומשתמשים בהם כדי להפעיל ולשפר את השירות.",
    "מידע על הלקוחות שלכם, כמו הקלטות ותמלולים, אנחנו מעבדים מטעמכם ולפי ההנחיות שלכם.",
    "לא נמכור מידע אישי לצדדים שלישיים.",
    "אפשר לבקש לעיין במידע שלכם, לתקן אותו או למחוק אותו.",
  ],
  sections: [
    {
      id: "general",
      title: "כללי",
      body: [
        "מדיניות פרטיות זו מתארת כיצד קול פיילוט, ע.מ. 214243628 (״CallPilot״ או ״אנחנו״), אוספת, משתמשת, שומרת ומאבטחת מידע אישי של משתמשי האתר והשירות.",
        "המדיניות נועדה לעמוד, בין היתר, בדרישות חוק הגנת הפרטיות, התשמ״א-1981, לרבות תיקון מס׳ 13 לחוק, ותקנות הגנת הפרטיות (אבטחת מידע), התשע״ז-2017, כפי שהם חלים על פעילותנו.",
        "המדיניות מתפרסמת בעברית ובאנגלית. במקרה של סתירה ביניהן, הנוסח העברי הוא הקובע.",
      ],
    },
    {
      id: "data-we-collect",
      title: "איזה מידע נאסף",
      body: [
        {
          list: [
            "פרטי זיהוי ויצירת קשר: שם, כתובת אימייל, מספר טלפון ופרטי חשבון התחברות.",
            "מידע תפעולי: נתוני שימוש במערכת, לוגים טכניים, נתוני דפדפן ומכשיר, ונתוני שיחות ותמלולים במסגרת השירות.",
            "מידע עסקי שאתם מזינים: לידים, הערות, תסריטים, הגדרות קמפיין ותוכן נוסף שאתם מזינים למערכת.",
          ],
        },
      ],
    },
    {
      id: "customer-data",
      title: "מידע שאנחנו מעבדים עבור הלקוחות שלנו",
      body: [
        "עסקים שמשתמשים ב־CallPilot (״הלקוחות שלנו״) מנהלים באמצעותו שיחות והודעות, בטלפון ובווטסאפ, עם אנשים שפונים אליהם או שהם פונים אליהם.",
        "במסגרת זו אנחנו מעבדים, בין היתר, מספרי טלפון, הקלטות שיחות, תמלולים, סיכומים, תוכן הודעות ומידע שנמסר במהלך השיחה. בהתאם לאופי העסק ולמה שנאמר בשיחה, המידע עשוי לכלול גם מידע בעל רגישות מיוחדת.",
        "שיחות והודעות מעובדות באמצעות מערכות לזיהוי דיבור, מודלי שפה ויצירת קול, כדי לנהל את השיחה, לתמלל אותה ולסכם אותה.",
        "לגבי מידע זה, הלקוח שלנו הוא בעל השליטה במאגר, ואנחנו מחזיקים ומעבדים את המידע מטעמו ולפי הנחיותיו. השימוש של הלקוח במידע כפוף למדיניות הפרטיות שלו.",
        "מי שמבקש לעיין במידע כזה, לתקן אותו או למחוק אותו מתבקש לפנות לעסק שאיתו התנהלה השיחה. אם הפנייה תגיע אלינו, נעביר אותה לעסק ונסייע לו לטפל בה.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "מטרות השימוש במידע",
      body: [
        {
          list: [
            "אספקת השירות, הפעלה שוטפת ושיפור המוצר.",
            "ניהול חשבון משתמש, תמיכה טכנית, מניעת הונאה ואבטחת מידע.",
            "עמידה בדרישות הדין, טיפול בפניות ואכיפת [תנאי השימוש](terms).",
            "יצירת מידע מצרפי ואנונימי שאינו מזהה אדם, כמו מדדי ביצוע ושימוש, לצורך שיפור השירות.",
            "שליחת עדכונים תפעוליים או שיווקיים בהתאם לדין ולהרשאות שבחרתם.",
          ],
        },
      ],
    },
    {
      id: "legal-basis",
      title: "בסיס משפטי והסכמה",
      body: [
        "אינכם חייבים על פי דין למסור לנו מידע אישי. עם זאת, בלי חלק מהמידע, כמו פרטי התקשרות ופרטי חשבון, לא נוכל לספק לכם את השירות.",
        "בשימוש בשירות ובהזנת מידע, אתם מאשרים שיש לכם הרשאה כדין למסור את המידע ולעבד אותו במערכת.",
        "כאשר הדין דורש הסכמה, נבקש אותה באופן מתאים (למשל בדיוור או בשימושים מסוימים במידע).",
      ],
    },
    {
      id: "retention-security",
      title: "שמירת מידע ואבטחת מידע",
      body: [
        "אנחנו נוקטים אמצעים סבירים ומקובלים לאבטחת מידע בהתאם לתקנות הגנת הפרטיות (אבטחת מידע), לרבות הפרדה לוגית בין המידע של לקוחות שונים, תקשורת מוצפנת, בקרות גישה, הפרדת הרשאות ותיעוד גישה ופעולות.",
        "הגישה למידע מוגבלת לעובדים מורשים בלבד, שמחויבים בסודיות ועברו הדרכה באבטחת מידע.",
        "המידע יישמר למשך הזמן הנדרש למתן השירות, לעמידה בחובות לפי דין, לפתרון מחלוקות ולאכיפת זכויות. מידע שאנחנו מעבדים עבור הלקוחות שלנו נשמר לפי ההגדרות וההנחיות שלהם, ובסיום ההתקשרות עם הלקוח נמחק באופן מאובטח, גם אצל ספקי המשנה שלנו.",
      ],
    },
    {
      id: "sharing",
      title: "שיתוף מידע עם צדדים שלישיים",
      body: [
        {
          list: [
            "ייתכן שנשתף מידע עם ספקי שירות שמסייעים לנו בתשתיות, אחסון, טלפוניה ומסרים, שירותי AI (זיהוי דיבור, מודלי שפה ויצירת קול), סליקה ותפעול המערכת. השיתוף נעשה לצורך מתן השירות ובכפוף להסכמים מתאימים.",
            "כשאתם מחברים את השירות למערכות אחרות, כמו CRM או יומן, נעביר אליהן מידע לפי ההגדרות שלכם.",
            "לא נמכור מידע אישי לצדדים שלישיים.",
            "נחשוף מידע אם נידרש לכך לפי דין, צו שיפוטי או דרישה של רשות מוסמכת.",
            "אם CallPilot תתמזג עם גוף אחר, תימכר או תעביר את פעילותה, המידע עשוי לעבור לגוף הנעבר, בתנאי שימשיך לחול עליו מדיניות שמגינה עליו במידה דומה.",
          ],
        },
      ],
    },
    {
      id: "international-transfers",
      title: "העברת מידע מחוץ לישראל",
      body: [
        "ייתכן שחלק מהמידע יעובד או יאוחסן מחוץ לישראל, אצל ספקי ענן או שירותים בינלאומיים.",
        "במקרים אלה אנחנו פועלים לנקוט מנגנוני הגנה מתאימים בהתאם לדין החל, ובכלל זה לתקנות הגנת הפרטיות (העברת מידע אל מאגרי מידע שמחוץ לגבולות המדינה).",
      ],
    },
    {
      id: "cookies",
      title: "קובצי Cookies וטכנולוגיות דומות",
      body: [
        "האתר עשוי להשתמש בקובצי Cookies לצורך תפעול, אבטחה, מדידה ושיפור חוויית השימוש.",
        "אפשר להגביל או למחוק קובצי Cookies דרך הגדרות הדפדפן, אך הדבר עלול לפגוע בחלק מהפונקציות באתר.",
      ],
    },
    {
      id: "your-rights",
      title: "הזכויות שלכם",
      body: [
        "בכפוף לדין, אתם יכולים לבקש לעיין במידע האישי שלכם, לתקן אותו או למחוק אותו, לבקש שנסיר אתכם מרשימות דיוור, וכן לעדכן הרשאות תקשורת והעדפות חשבון.",
        "בקשות ימולאו בהתאם לחוק, לאחר זיהוי מתאים ובכפוף למגבלות תפעוליות ומשפטיות רלוונטיות.",
        "אם אתם סבורים שהמידע שלכם לא טופל כדין, אתם יכולים לפנות גם לרשות להגנת הפרטיות.",
      ],
    },
    {
      id: "age",
      title: "גיל וקטינים",
      body: [
        "השירות מיועד לעסקים ולארגונים, ומשתמשי השירות צריכים להיות בני 18 ומעלה.",
        "אם יתברר לנו שנאסף מידע מקטין כמשתמש בשירות ללא הרשאה מתאימה, נפעל למחיקתו בהתאם לנסיבות ולדרישות הדין.",
      ],
    },
    {
      id: "changes",
      title: "שינויים במדיניות",
      body: [
        "אנחנו רשאים לעדכן מדיניות זו מעת לעת. תאריך העדכון האחרון מופיע בראש העמוד, ועל שינוי מהותי נודיע מראש.",
        "המשך השימוש באתר ובשירות לאחר עדכון המדיניות מהווה הסכמה לנוסח המעודכן, בכפוף לדין.",
      ],
    },
    {
      id: "contact",
      title: "יצירת קשר",
      body: [
        "לפניות בנושא פרטיות, ובכלל זה בקשות לעיון, תיקון או מחיקה, כתבו לנו לכתובת support@callpilot.co.il או בדואר אל רחוב אליעזר מזל 4, ראשון לציון.",
        "בפנייה ציינו פרטים מזהים בסיסיים, כדי שנוכל לטפל בבקשה באופן מאובטח.",
      ],
    },
  ],
};

const privacyEn: LegalDoc = {
  meta: {
    title: "Privacy policy | CallPilot",
    description: "How CallPilot collects, uses, stores and protects the personal information of website and service users, and of people who talk to our customers.",
  },
  title: "Privacy policy",
  lead: "How we collect, use, store and protect the personal information of people who use our website and service.",
  updated: "December 12, 2026",
  updatedIso: "2026-12-12",
  summary: [
    "We collect contact details, usage data and the information you enter into the system, and use them to run and improve the service.",
    "Information about your customers, such as recordings and transcripts, we process on your behalf and according to your instructions.",
    "We will not sell personal information to third parties.",
    "You can ask to access, correct or delete your information.",
  ],
  sections: [
    {
      id: "general",
      title: "General",
      body: [
        "This privacy policy describes how CallPilot, business number 214243628 (“we”), collects, uses, stores and protects the personal information of users of its website and service.",
        "The policy is intended to meet, among others, the requirements of the Israeli Protection of Privacy Law, 5741-1981, including Amendment No. 13, and the Protection of Privacy Regulations (Data Security), 5777-2017, as they apply to our activity.",
        "This policy is published in Hebrew and English. If the two differ, the Hebrew version prevails.",
      ],
    },
    {
      id: "data-we-collect",
      title: "Information we collect",
      body: [
        {
          list: [
            "Identification and contact details: name, email address, phone number and login account details.",
            "Operational information: system usage data, technical logs, browser and device data, and call data and transcripts as part of the service.",
            "Business information you enter: leads, notes, scripts, campaign settings and other content you add to the system.",
          ],
        },
      ],
    },
    {
      id: "customer-data",
      title: "Information we process for our customers",
      body: [
        "Businesses that use CallPilot (“our customers”) use it to hold calls and message conversations, by phone and WhatsApp, with people who contact them or whom they contact.",
        "In doing so we process, among other things, phone numbers, call recordings, transcripts, summaries, message content and information shared during the conversation. Depending on the business and what is said, this may include information of special sensitivity.",
        "Calls and messages are processed by speech recognition, language model and voice generation systems in order to conduct, transcribe and summarize the conversation.",
        "For this information, our customer is the database controller, and we hold and process it on their behalf and according to their instructions. The customer's use of the information is governed by their own privacy policy.",
        "To access, correct or delete such information, please contact the business you spoke with. If a request reaches us, we will pass it to that business and help them handle it.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use information",
      body: [
        {
          list: [
            "Providing, operating and improving the service.",
            "Managing user accounts, technical support, fraud prevention and information security.",
            "Meeting legal requirements, handling requests and enforcing our [terms of use](terms).",
            "Creating aggregated, anonymous information that does not identify anyone, such as performance and usage metrics, to improve the service.",
            "Sending operational or marketing updates in line with the law and the permissions you chose.",
          ],
        },
      ],
    },
    {
      id: "legal-basis",
      title: "Legal basis and consent",
      body: [
        "You are not legally required to give us personal information. However, without some of it, such as contact and account details, we cannot provide the service.",
        "By using the service and entering information, you confirm that you are lawfully permitted to provide that information and have it processed in the system.",
        "Where the law requires consent, we will ask for it in an appropriate way (for example, for mailings or certain uses of information).",
      ],
    },
    {
      id: "retention-security",
      title: "Retention and security",
      body: [
        "We take reasonable and accepted measures to protect information in line with the Protection of Privacy Regulations (Data Security), including logical separation between different customers' data, encrypted communication, access controls, separation of permissions and logging of access and activity.",
        "Access to information is limited to authorized employees who are bound by confidentiality and trained in information security.",
        "Information is kept for as long as needed to provide the service, meet legal obligations, resolve disputes and enforce rights. Information we process for our customers is kept according to their settings and instructions, and when our engagement with the customer ends it is securely deleted, including at our sub-processors.",
      ],
    },
    {
      id: "sharing",
      title: "Sharing with third parties",
      body: [
        {
          list: [
            "We may share information with service providers that help us with infrastructure, hosting, telephony and messaging, AI services (speech recognition, language models and voice generation), payment processing and operating the system. Sharing is for providing the service and subject to appropriate agreements.",
            "When you connect the service to other systems, such as a CRM or calendar, we send information to them according to your settings.",
            "We will not sell personal information to third parties.",
            "We will disclose information if required to by law, court order or a demand from a competent authority.",
            "If CallPilot merges with another entity, is sold or transfers its business, information may pass to the acquiring entity, provided it remains covered by a policy that protects it to a similar degree.",
          ],
        },
      ],
    },
    {
      id: "international-transfers",
      title: "Transfers outside Israel",
      body: [
        "Some information may be processed or stored outside Israel, with cloud providers or international services.",
        "In those cases we work to apply appropriate safeguards in line with applicable law, including the Protection of Privacy Regulations (Transfer of Data to Databases Abroad).",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and similar technologies",
      body: [
        "The website may use cookies for operation, security, measurement and improving the user experience.",
        "You can limit or delete cookies in your browser settings, but this may affect some functions of the website.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: [
        "Subject to the law, you can ask to access, correct or delete your personal information, ask to be removed from mailing lists, and update your communication permissions and account preferences.",
        "Requests are handled in line with the law, after appropriate identification and subject to relevant operational and legal limits.",
        "If you believe your information was not handled lawfully, you can also contact the Israeli Privacy Protection Authority.",
      ],
    },
    {
      id: "age",
      title: "Age and minors",
      body: [
        "The service is intended for businesses and organizations, and its users must be 18 or older.",
        "If we learn that information was collected from a minor as a user of the service without appropriate permission, we will act to delete it as the circumstances and the law require.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "We may update this policy from time to time. The date of the latest update appears at the top of this page, and we will give advance notice of material changes.",
        "Continuing to use the website and service after the policy is updated means you accept the updated version, subject to the law.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: [
        "For privacy questions, including requests to access, correct or delete information, write to us at support@callpilot.co.il or by post to 4 Eliezer Mazal St., Rishon LeZion, Israel.",
        "Please include basic identifying details so we can handle your request securely.",
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Terms of use: standard B2B SaaS structure for an Israeli company.   */
/* ------------------------------------------------------------------ */

const termsHe: LegalDoc = {
  meta: {
    title: "תנאי שימוש | CallPilot",
    description: "התנאים לשימוש באתר ובשירות CallPilot: סוכני AI לשיחות והודעות, דשבורד לקוחות ואוטומציות.",
  },
  title: "תנאי שימוש",
  lead: "התנאים לשימוש באתר ובשירות CallPilot. כדאי לקרוא אותם לפני שמתחילים.",
  updated: "12 בדצמבר 2026",
  updatedIso: "2026-12-12",
  summary: [
    "המידע שאתם מזינים ונתוני הלקוחות שלכם שייכים לכם. אנחנו משתמשים בהם כדי לספק ולשפר את השירות, כמפורט במדיניות הפרטיות.",
    "אתם אחראים לקבל מהלקוחות שלכם את ההסכמות הנדרשות לפי דין, להקלטה ולפניות שיווקיות.",
    "סוכני AI עלולים לטעות. כדאי לבדוק את ההגדרות ולעקוב אחרי השיחות.",
    "אפשר לבטל בכל עת. הביטול נכנס לתוקף בסוף תקופת החיוב, ואין החזר על דקות.",
  ],
  sections: [
    {
      id: "acceptance",
      title: "כללי והסכמה לתנאים",
      body: [
        "תנאים אלה הם הסכם בינכם לבין קול פיילוט, ע.מ. 214243628 (״CallPilot״ או ״אנחנו״), והם חלים על השימוש באתר ובשירות שלנו (״השירות״). השימוש באתר או בשירות מהווה הסכמה לתנאים אלה ול[מדיניות הפרטיות](privacy).",
        "השירות מיועד לעסקים ולארגונים בלבד, ואינו מיועד לשימוש אישי או ביתי. כדי להשתמש בשירות עליכם להיות בני 18 ומעלה.",
        "אם אתם משתמשים בשירות מטעם עסק או ארגון, אתם מאשרים שאתם מוסמכים להתחייב בשמו לתנאים אלה, ו״אתם״ בתנאים אלה כולל גם אותו.",
        "אם חתמתם איתנו על הסכם התקשרות או טופס הזמנה, ההוראות שבהם גוברות על תנאים אלה במקרה של סתירה.",
        "התנאים מנוסחים בלשון רבים מטעמי נוחות ומתייחסים לכל המגדרים.",
      ],
    },
    {
      id: "the-service",
      title: "השירות",
      body: [
        "CallPilot היא פלטפורמה לתקשורת לקוחות: סוכני AI שעונים לשיחות טלפון ומבצעים אותן ועונים להודעות בווטסאפ, הקלטה ותמלול של שיחות, דשבורד לקוחות שמרכז את כל השיחות, ואוטומציות שפועלות אחרי כל שיחה.",
        "היקף השירות, מספר המשתמשים ומכסת הדקות נקבעים לפי החבילה שבחרתם. אנחנו רשאים לשפר, לשנות או להפסיק תכונות מסוימות, ונעדכן מראש על שינוי מהותי שפוגע בשירות שקיבלתם.",
      ],
    },
    {
      id: "account",
      title: "חשבון ואבטחה",
      body: [
        {
          list: [
            "מסרו פרטים נכונים ועדכניים בעת ההרשמה ועדכנו אותם כשהם משתנים.",
            "שמרו על פרטי ההתחברות בסוד. אתם אחראים לכל פעולה שנעשית בחשבון שלכם.",
            "אם אתם חושדים בשימוש לא מורשה בחשבון, הודיעו לנו מיד.",
          ],
        },
      ],
    },
    {
      id: "acceptable-use",
      title: "שימוש מותר",
      body: [
        "אסור להשתמש בשירות כדי:",
        {
          list: [
            "לשלוח דבר פרסומת, לרבות בהודעות SMS, בהודעות ווטסאפ או בשיחות במערכת חיוג אוטומטי, בלי הסכמה מפורשת מראש של הנמען כנדרש בסעיף 30א לחוק התקשורת (בזק ושידורים), התשמ״ב-1982.",
            "לפנות לנמענים הרשומים במאגר ״אל תתקשרו אליי״ לפי חוק הגנת הצרכן, התשמ״א-1981.",
            "לבצע צנתוקים או שיחות הטרדה, להתחזות לאדם או לגוף אחר, להטעות, להטריד או לפגוע באחרים.",
            "לבצע כל פעילות בלתי חוקית אחרת.",
            "להעביר תוכן בלתי חוקי, פוגעני או מפר זכויות של אחרים.",
            "לנסות לחדור למערכת, לעקוף מנגנוני אבטחה, להעתיק את השירות או לבצע בו הנדסה לאחור.",
            "להעמיס על השירות או לשבש את פעולתו התקינה.",
          ],
        },
      ],
    },
    {
      id: "your-customers",
      title: "האחריות שלכם כלפי הלקוחות שלכם",
      body: [
        "אתם מחליטים אילו שיחות והודעות השירות מבצע בשמכם, ולמי. לכן אתם ה״מפרסם״ לפי חוק התקשורת וחוק הגנת הצרכן, ואתם לבדכם אחראים לכל שיחה, הודעה או פנייה שנעשית דרך השירות למספרים שהעליתם, ולכך שהן יעמדו בדין. בין היתר, עליכם:",
        {
          list: [
            "להעלות לשירות רק מספרי טלפון ופרטים שהושגו כדין, ושלגביהם יש הסכמה מפורשת ומתועדת לקבלת הפניות, כנדרש בחוק.",
            "לשמור תיעוד של ההסכמות ולהציג לנו אותו לפי בקשה. נטל ההוכחה שניתנה הסכמה מוטל עליכם.",
            "לסנן את רשימות הפנייה שלכם מול מאגר ״אל תתקשרו אליי״ לפחות אחת ל־15 ימים. אם נציע כלי לסינון כזה, הוא כלי עזר בלבד שניתן כפי שהוא, ועליכם לוודא בעצמכם שהסינון תקין.",
            "לאפשר בתחילת כל שיחה שמבוצעת בחיוג אוטומטי או על ידי סוכן AI דרך פשוטה ומיידית להסרה מרשימת הפנייה, כמו לחיצה על מקש, ולכבד כל בקשת הסרה מיד.",
            "לקבל את ההסכמות הנדרשות להקלטת שיחות, לתמלול ולשמירת המידע, לפי חוק האזנת סתר, התשל״ט-1979, וחוק הגנת הפרטיות.",
            "ליידע את הלקוחות שלכם שהשיחה מוקלטת ושהם מדברים עם סוכן AI, ככל שהדין מחייב זאת.",
            "לשלוח הודעות ולבצע פניות שיווקיות רק למי שנתן לכך הסכמה, ולכבד בקשות הסרה.",
            "לעמוד במדיניות WhatsApp לעסקים, ובכלל זה לקבל הסכמה מהנמען לפני שליחת הודעות יזומות בווטסאפ.",
            "לוודא שיש לכם בסיס חוקי לכל מידע אישי שאתם מעלים לשירות.",
          ],
        },
      ],
    },
    {
      id: "data-processing",
      title: "עיבוד מידע מטעמכם",
      body: [
        "לגבי מידע אישי על הלקוחות שלכם שמעובד בשירות, אתם בעלי השליטה במאגר, ואנחנו מחזיקים ומעבדים את המידע מטעמכם. בעניין זה אנחנו מתחייבים:",
        {
          list: [
            "לעבד את המידע רק לצורך מתן השירות ולפי ההנחיות וההגדרות שלכם.",
            "להחיל חובת סודיות על העובדים ועל נותני השירות שלנו שמקבלים גישה למידע.",
            "לנקוט אמצעי אבטחה בהתאם לתקנות הגנת הפרטיות (אבטחת מידע), התשע״ז-2017.",
            "להודיע לכם ללא דיחוי על אירוע אבטחה חמור שנוגע למידע שלכם.",
            "להעביר מידע לספקי משנה רק בכפוף להסכמים שמחייבים אותם להגנה מתאימה.",
            "לסייע לכם, במידה סבירה, בטיפול בבקשות של הלקוחות שלכם לעיון, תיקון ומחיקה.",
            "בסיום ההתקשרות, להחזיר או למחוק את המידע כמפורט בסעיף ״ביטול וסיום״.",
          ],
        },
        "לקוחות שזקוקים לכך יכולים לבקש מאיתנו הסכם עיבוד מידע (DPA) נפרד.",
      ],
    },
    {
      id: "ai-agents",
      title: "סוכני AI",
      body: [
        "התשובות של סוכני ה־AI נוצרות באופן אוטומטי על ידי מודלים הסתברותיים. הן עלולות להיות שגויות, חלקיות, מוטות או לא מתאימות להקשר.",
        "אתם אחראים להגדרות הסוכן, לתסריטים, להנחיות (Prompts) ולמידע שהוא מקבל, וכן לבדוק, לאשר ולפקח על הפלט שלו. מומלץ לבדוק את הסוכן לפני הפעלה, לעקוב אחרי שיחות ולהגדיר מתי השיחה עוברת לצוות שלכם.",
        "ככל שהדין מתיר, איננו אחראים למצג, להבטחה או להתחייבות שסוכן AI נתן בשיחה, או לנזק שנגרם לכם או לצד שלישי בעקבותיהם.",
        "אין להסתמך על הסוכן לבדו בהחלטות בעלות השלכה משמעותית על הלקוח, כמו החלטות רפואיות, משפטיות או פיננסיות.",
      ],
    },
    {
      id: "your-data",
      title: "התוכן והמידע שלכם",
      body: [
        "התוכן שאתם מזינים לשירות, ובכלל זה נתוני לקוחות, תסריטים והגדרות, נשאר שלכם, וכך גם הפלט שהשירות מפיק עבורכם, כמו הקלטות, תמלולים וסיכומים.",
        "אתם מעניקים לנו רשות מוגבלת להשתמש בתוכן הזה במידה הנדרשת כדי לספק, לתחזק, לאבטח ולשפר את השירות, כמפורט ב[מדיניות הפרטיות](privacy).",
        "מידע מצרפי ואנונימי שנוצר במהלך מתן השירות, כמו מדדי ביצוע, אינו מזהה אתכם או את הלקוחות שלכם, והוא שלנו. נשתמש בו לשיפור השירות.",
      ],
    },
    {
      id: "intellectual-property",
      title: "קניין רוחני",
      body: [
        "השירות, האתר, הקוד, העיצוב, השם CallPilot והסימנים המסחריים שייכים לנו או לבעלי הרישיון שלנו. השימוש בשירות אינו מעביר לכם זכויות בהם, מלבד רישיון שימוש לפי תנאים אלה, במהלך תקופת המנוי, לצורכי העסק שלכם בלבד. הרישיון אינו בלעדי, ואי אפשר להעביר אותו או לתת רישיון משנה.",
        "אם תשלחו לנו הצעות או משוב, נוכל להשתמש בהם לשיפור השירות בלי התחייבות כלפיכם.",
      ],
    },
    {
      id: "billing",
      title: "תשלום וחיוב",
      body: [
        {
          list: [
            "המחירים נקובים בשקלים ואינם כוללים מע״מ, אלא אם צוין אחרת.",
            "אתם משלמים דמי מנוי ועמלות שימוש, כמו דקות שיחה, לפי החבילה שבחרתם או טופס ההזמנה. החיוב מראש או בדיעבד, לפי מה שנקבע בחבילה או בטופס ההזמנה, בכרטיס אשראי או בהוראת קבע. שימוש מעבר למכסה בחבילה מחויב לפי המחירון.",
            "אין החזר על דקות: דקות שלא נוצלו, בחבילה או בחבילת דקות נוספות, אינן מוחזרות ואינן מזכות בזיכוי.",
            "שינוי מחירים יחול מתקופת החיוב הבאה, לאחר הודעה מראש.",
            "אם תשלום לא יתקבל תוך 7 ימים מהמועד שנקבע לו, נוכל להשעות או לחסום את הגישה לשירות עד להסדרתו.",
          ],
        },
      ],
    },
    {
      id: "cancellation",
      title: "ביטול וסיום",
      body: [
        "אפשר לבטל את המנוי בכל עת. הביטול נכנס לתוקף בסוף תקופת החיוב הנוכחית, ואין החזר על תקופה ששולמה או על דקות, אלא אם הדין קובע אחרת. אם חתמתם על הסכם או טופס הזמנה לתקופת מנוי מוגדרת, יחולו הוראות החידוש וההודעה שבו.",
        "אנחנו רשאים להשעות או לסיים את השירות באופן מיידי אם תפרו תנאים אלה, אם תשלום לא יתקבל במועד, אם ייפתחו נגדכם הליכי חדלות פירעון, אם השימוש שלכם מפר את הדין, מסכן את השירות או משתמשים אחרים או חושף אותנו לסיכון משפטי או רגולטורי, או אם הדין מחייב זאת.",
        "לאחר סיום תוכלו לבקש לייצא את המידע שלכם לפרק זמן סביר. לאחר מכן המידע יימחק באופן מאובטח, גם אצל ספקי המשנה שלנו, בהתאם ל[מדיניות הפרטיות](privacy), ולפי בקשה נאשר לכם את המחיקה בכתב.",
      ],
    },
    {
      id: "availability",
      title: "זמינות השירות",
      body: [
        "אנחנו עושים מאמץ סביר שהשירות יהיה זמין ותקין, אך לא מתחייבים לזמינות רציפה וללא תקלות.",
        "השירות נשען גם על ספקים ותשתיות חיצוניים, כמו ספקי טלפוניה וסלולר, WhatsApp, רשת האינטרנט, ספקי ענן וספקי שירותי AI. איננו אחראים לתקלה, לעיכוב, לניתוק או להשבתה שנובעים מהם.",
        "התחייבות לרמת זמינות, וזיכוי בגין אי־עמידה בה, חלות רק אם נקבעו בהסכם חתום בינינו, ובהיקף שנקבע בו.",
      ],
    },
    {
      id: "liability",
      title: "הגבלת אחריות",
      body: [
        "השירות ניתן כפי שהוא (AS IS) ובהתאם לזמינותו (AS AVAILABLE), בלי אחריות מכללא, לרבות להתאמה למטרה מסוימת.",
        "ככל שהדין מתיר, אנחנו, מנהלינו, עובדינו וספקינו לא נהיה אחראים לנזק עקיף, תוצאתי או מיוחד, לאובדן רווחים, הכנסות או הזדמנויות עסקיות, לפגיעה במוניטין או לאובדן מידע.",
        "ככל שהדין מתיר, האחריות הכוללת שלנו בקשר לשירות, מכל עילה, מוגבלת לסכום ששילמתם לנו בשנים עשר החודשים שקדמו לאירוע שהוליד את התביעה.",
        "אתם מתחייבים לשפות אותנו, את מנהלינו ואת עובדינו על כל נזק, הוצאה, קנס או עיצום כספי, לרבות שכר טרחת עורך דין סביר, שנגרמו עקב:",
        {
          list: [
            "הפרת תנאים אלה, ובכלל זה ההתחייבויות שלכם לגבי הסכמות, מאגר ״אל תתקשרו אליי״ ופניות שיווקיות.",
            "טענה של צד שלישי שהמידע, התסריטים או השימוש שלכם בשירות פוגעים בזכויות שלו, לרבות בפרטיות או בקניין רוחני.",
            "טענה של לקוח או נמען שלכם בעקבות שיחה או הודעה שנעשו דרך השירות, לרבות בגלל פלט של סוכן AI.",
            "הפרת דיני הגנת הפרטיות או דין אחר בשימוש שלכם בשירות.",
          ],
        },
      ],
    },
    {
      id: "changes",
      title: "שינויים בתנאים",
      body: [
        "אנחנו רשאים לעדכן תנאים אלה מעת לעת. תאריך העדכון האחרון מופיע בראש העמוד, ועל שינוי מהותי נודיע מראש.",
        "המשך השימוש בשירות לאחר העדכון מהווה הסכמה לנוסח המעודכן.",
      ],
    },
    {
      id: "law",
      title: "דין וסמכות שיפוט",
      body: [
        "על תנאים אלה יחולו דיני מדינת ישראל בלבד. סמכות השיפוט הבלעדית נתונה לבתי המשפט המוסמכים בעיר ראשון לציון.",
      ],
    },
    {
      id: "miscellaneous",
      title: "הוראות כלליות",
      body: [
        {
          list: [
            "תנאים אלה, יחד עם מדיניות הפרטיות, תנאי החבילה שבחרתם וכל הסכם או טופס הזמנה שחתמתם עליו, הם ההסכם המלא בינינו בנוגע לשירות.",
            "אם הוראה בתנאים אלה תימצא בלתי תקפה, שאר ההוראות ימשיכו לחול.",
            "ויתור או שיהוי באכיפת זכות לא ייחשבו כוויתור עליה.",
            "אינכם רשאים להעביר את זכויותיכם או חובותיכם לפי תנאים אלה בלי הסכמה מראש ובכתב מאיתנו. אנחנו רשאים להעביר את זכויותינו וחובותינו לפי תנאים אלה.",
            "התנאים מתפרסמים בעברית ובאנגלית. במקרה של סתירה ביניהם, הנוסח העברי הוא הקובע.",
          ],
        },
      ],
    },
    {
      id: "contact",
      title: "יצירת קשר",
      body: ["לשאלות על תנאים אלה כתבו לנו לכתובת support@callpilot.co.il או בדואר אל רחוב אליעזר מזל 4, ראשון לציון."],
    },
  ],
};

const termsEn: LegalDoc = {
  meta: {
    title: "Terms of use | CallPilot",
    description: "The terms for using the CallPilot website and service: AI agents for calls and messages, a customer dashboard and automations.",
  },
  title: "Terms of use",
  lead: "The terms for using the CallPilot website and service. Worth a read before you start.",
  updated: "December 12, 2026",
  updatedIso: "2026-12-12",
  summary: [
    "The information you enter and your customers' data belong to you. We use them to provide and improve the service, as described in our privacy policy.",
    "You are responsible for getting your customers' consent as the law requires, for recording and for marketing.",
    "AI agents can make mistakes. Review their settings and keep an eye on conversations.",
    "You can cancel at any time. Cancellation takes effect at the end of the billing period, and minutes are not refunded.",
  ],
  sections: [
    {
      id: "acceptance",
      title: "General and acceptance",
      body: [
        "These terms are an agreement between you and CallPilot, business number 214243628 (“we”), and apply to your use of our website and service (the “service”). By using the website or the service, you agree to these terms and to our [privacy policy](privacy).",
        "The service is intended for businesses and organizations only, not for personal or household use. You must be 18 or older to use it.",
        "If you use the service on behalf of a business or organization, you confirm that you are authorized to bind it to these terms, and “you” in these terms includes it.",
        "If you signed a services agreement or order form with us, its provisions prevail over these terms where the two conflict.",
      ],
    },
    {
      id: "the-service",
      title: "The service",
      body: [
        "CallPilot is a customer communications platform: AI agents that answer and make phone calls and answer WhatsApp messages, call recording and transcription, a customer dashboard that keeps every conversation in one place, and automations that run after each conversation.",
        "The scope of the service, number of users and minute allowance depend on the plan you choose. We may improve, change or retire certain features, and we will tell you in advance about any material change that reduces the service you receive.",
      ],
    },
    {
      id: "account",
      title: "Your account and security",
      body: [
        {
          list: [
            "Give accurate, current details when you sign up and keep them up to date.",
            "Keep your login details secret. You are responsible for all activity in your account.",
            "If you suspect unauthorized use of your account, tell us right away.",
          ],
        },
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      body: [
        "You may not use the service to:",
        {
          list: [
            "Send advertising, including by SMS, WhatsApp or calls made with an automatic dialing system, without the recipient's prior explicit consent as required by section 30A of the Israeli Communications Law (Telecommunications and Broadcasting), 5742-1982.",
            "Contact people listed in the Israeli “Do Not Call” registry under the Consumer Protection Law, 5741-1981.",
            "Make missed-call bait (“tzintuk”) or harassing calls, impersonate another person or entity, mislead, harass or harm others.",
            "Carry out any other unlawful activity.",
            "Transmit unlawful or offensive content, or content that infringes the rights of others.",
            "Try to break into the system, get around security measures, copy the service or reverse engineer it.",
            "Overload the service or disrupt its normal operation.",
          ],
        },
      ],
    },
    {
      id: "your-customers",
      title: "Your responsibility to your customers",
      body: [
        "You decide which calls and messages the service handles on your behalf, and with whom. You are therefore the “advertiser” under the Communications Law and the Consumer Protection Law, and you alone are responsible for every call, message or contact made through the service to numbers you uploaded, and for making sure it complies with the law. Among other things, you must:",
        {
          list: [
            "Upload only phone numbers and details that were obtained lawfully and for which you have explicit, documented consent to be contacted, as the law requires.",
            "Keep records of that consent and show them to us on request. The burden of proving consent is on you.",
            "Check your contact lists against the “Do Not Call” registry at least every 15 days. If we offer a tool for this, it is an aid provided as is, and you must verify the filtering yourself.",
            "At the start of every call made by automatic dialing or by an AI agent, give a simple, immediate way to opt out of further contact, such as pressing a key, and honour every opt-out request right away.",
            "Get the consent required to record calls, transcribe them and keep the information, under the Wiretapping Law, 5739-1979, and privacy law.",
            "Tell your customers that the call is recorded and that they are talking to an AI agent, where the law requires it.",
            "Send marketing messages and make marketing contact only with people who agreed to it, and honour opt-out requests.",
            "Follow WhatsApp's business policies, including getting the recipient's opt-in before sending them business-initiated WhatsApp messages.",
            "Make sure you have a legal basis for any personal information you upload to the service.",
          ],
        },
      ],
    },
    {
      id: "data-processing",
      title: "Processing data on your behalf",
      body: [
        "For personal information about your customers that is processed in the service, you are the database controller, and we hold and process it on your behalf. In this respect we commit to:",
        {
          list: [
            "Process the information only to provide the service and according to your instructions and settings.",
            "Bind our employees and service providers who access the information to confidentiality.",
            "Apply security measures in line with the Protection of Privacy Regulations (Data Security), 5777-2017.",
            "Notify you without undue delay of a severe security incident affecting your information.",
            "Pass information to sub-processors only under agreements that require appropriate protection.",
            "Reasonably assist you in handling your customers' requests to access, correct or delete their information.",
            "When the service ends, return or delete the information as described under “Cancellation and termination”.",
          ],
        },
        "Customers who need one can ask us for a separate data processing agreement (DPA).",
      ],
    },
    {
      id: "ai-agents",
      title: "AI agents",
      body: [
        "Answers from the AI agents are generated automatically by probabilistic models. They can be wrong, incomplete, biased or unsuitable for the context.",
        "You are responsible for the agent's settings, scripts, prompts and the information it is given, and for reviewing, approving and monitoring what it produces. We recommend testing an agent before going live, monitoring conversations and setting when a conversation is handed off to your team.",
        "To the extent the law allows, we are not liable for any statement, promise or commitment an AI agent makes in a conversation, or for damage it causes you or a third party.",
        "Do not rely on the agent alone for decisions with a significant effect on a customer, such as medical, legal or financial decisions.",
      ],
    },
    {
      id: "your-data",
      title: "Your content and data",
      body: [
        "Content you enter into the service, including customer data, scripts and settings, remains yours, and so does the output the service produces for you, such as recordings, transcripts and summaries.",
        "You give us a limited permission to use that content as needed to provide, maintain, secure and improve the service, as described in our [privacy policy](privacy).",
        "Aggregated, anonymous information created while providing the service, such as performance metrics, does not identify you or your customers and belongs to us. We use it to improve the service.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      body: [
        "The service, website, code, design, the CallPilot name and trademarks belong to us or our licensors. Using the service does not give you any rights in them, other than a licence to use the service under these terms, during your subscription and for your own business purposes only. The licence is non-exclusive, and you may not transfer or sublicense it.",
        "If you send us suggestions or feedback, we may use them to improve the service without any obligation to you.",
      ],
    },
    {
      id: "billing",
      title: "Payment and billing",
      body: [
        {
          list: [
            "Prices are in Israeli shekels (₪) and exclude VAT unless stated otherwise.",
            "You pay a subscription fee and usage fees, such as call minutes, according to your plan or order form. Billing is in advance or in arrears, as your plan or order form sets, by credit card or standing order. Usage beyond your plan's allowance is charged according to the price list.",
            "Minutes are not refunded: unused minutes, whether in your plan or in an extra minute pack, are not refunded or credited.",
            "Price changes apply from the next billing period, after advance notice.",
            "If a payment is more than 7 days late, we may suspend or block access to the service until it is settled.",
          ],
        },
      ],
    },
    {
      id: "cancellation",
      title: "Cancellation and termination",
      body: [
        "You can cancel your subscription at any time. Cancellation takes effect at the end of the current billing period, and paid periods and minutes are not refunded unless the law requires otherwise. If you signed an agreement or order form for a set subscription period, its renewal and notice terms apply.",
        "We may suspend or end the service immediately if you breach these terms, if a payment is not made on time, if insolvency proceedings are opened against you, if your use breaks the law, puts the service or other users at risk or exposes us to legal or regulatory risk, or if the law requires it.",
        "After termination you can ask to export your data for a reasonable period. After that, the data is securely deleted, including at our sub-processors, in line with our [privacy policy](privacy), and on request we will confirm the deletion in writing.",
      ],
    },
    {
      id: "availability",
      title: "Service availability",
      body: [
        "We make reasonable efforts to keep the service available and working, but we do not promise uninterrupted or error-free operation.",
        "The service also relies on outside providers and infrastructure, such as telephony and mobile carriers, WhatsApp, the internet, cloud providers and AI service providers. We are not liable for faults, delays, disconnections or outages caused by them.",
        "A service level commitment, and any credit for missing it, applies only if set in an agreement we have signed with you, and only to the extent set there.",
      ],
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: [
        "The service is provided as is and as available, without implied warranties, including fitness for a particular purpose.",
        "To the extent the law allows, we, our officers, employees and suppliers are not liable for indirect, consequential or special damage, loss of profits, revenue or business opportunities, harm to reputation, or loss of data.",
        "To the extent the law allows, our total liability in connection with the service, on any grounds, is limited to the amount you paid us in the twelve months before the event that gave rise to the claim.",
        "You agree to indemnify us, our officers and employees for any damage, cost, fine or financial sanction, including reasonable legal fees, caused by:",
        {
          list: [
            "Your breach of these terms, including your commitments on consent, the “Do Not Call” registry and marketing contact.",
            "A third-party claim that your information, scripts or use of the service infringe their rights, including privacy or intellectual property.",
            "A claim by your customer or a person you contacted arising from a call or message made through the service, including because of an AI agent's output.",
            "A breach of privacy law or other law in your use of the service.",
          ],
        },
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: [
        "We may update these terms from time to time. The date of the latest update appears at the top of this page, and we will give advance notice of material changes.",
        "Continuing to use the service after an update means you accept the updated version.",
      ],
    },
    {
      id: "law",
      title: "Governing law and jurisdiction",
      body: [
        "These terms are governed solely by the laws of the State of Israel. The competent courts in the city of Rishon LeZion have exclusive jurisdiction.",
      ],
    },
    {
      id: "miscellaneous",
      title: "General provisions",
      body: [
        {
          list: [
            "These terms, together with our privacy policy, the terms of your plan and any agreement or order form you signed, are the entire agreement between us regarding the service.",
            "If any provision of these terms is found invalid, the remaining provisions continue to apply.",
            "Waiving or delaying the enforcement of a right does not mean giving it up.",
            "You may not transfer your rights or obligations under these terms without our prior written consent. We may transfer our rights and obligations under these terms.",
            "These terms are published in Hebrew and English. If the two differ, the Hebrew version prevails.",
          ],
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      body: ["For questions about these terms, write to us at support@callpilot.co.il or by post to 4 Eliezer Mazal St., Rishon LeZion, Israel."],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Accessibility statement (Equal Rights for Persons with Disabilities */
/* (Service Accessibility Adjustments) Regulations, 2013, reg. 35).    */
/* Known limitations come from an axe audit of the site, 12 Dec 2026:  */
/* keep them in step with the site, and remove each one once fixed.    */
/* ------------------------------------------------------------------ */

const accessibilityHe: LegalDoc = {
  meta: {
    title: "הצהרת נגישות | CallPilot",
    description: "מה עשינו כדי שאתר CallPilot יהיה נגיש, מה עדיין לא נגיש, ואיך לפנות אלינו בנושא נגישות.",
  },
  title: "הצהרת נגישות",
  lead: "מה עשינו כדי שהאתר יהיה נגיש, מה עדיין לא, ואיך לפנות אלינו.",
  updated: "12 בדצמבר 2026",
  updatedIso: "2026-12-12",
  summary: [
    "אנחנו רוצים שכל אחד יוכל להשתמש באתר, כולל אנשים עם מוגבלות.",
    "אנחנו פועלים להתאים את האתר לתקן הישראלי 5568 ברמה AA. כרגע האתר עומד בו באופן חלקי, ופירטנו למטה מה עוד לא נגיש.",
    "נתקלתם בבעיה? כתבו לנו לכתובת support@callpilot.co.il ונטפל בה.",
  ],
  sections: [
    {
      id: "general",
      title: "כללי",
      body: [
        "הצהרה זו חלה על אתר CallPilot, שמציג את השירות שלנו, ובו גם [מדיניות הפרטיות](privacy) ו[תנאי השימוש](terms).",
        "ההצהרה נכתבה לפי חוק שוויון זכויות לאנשים עם מוגבלות, התשנ״ח-1998, ותקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג-2013.",
        "ההצהרה מתפרסמת בעברית ובאנגלית. במקרה של סתירה ביניהן, הנוסח העברי הוא הקובע.",
      ],
    },
    {
      id: "standard",
      title: "רמת הנגישות",
      body: [
        "אנחנו פועלים להתאים את האתר לתקן הישראלי ת״י 5568, שמבוסס על הנחיות WCAG 2.0, ברמה AA.",
        "נכון למועד העדכון שלמעלה, האתר עומד בתקן באופן חלקי. ההתאמה נבדקה בכלי בדיקה אוטומטי ובניווט במקלדת, במסך מחשב ובמסך טלפון.",
      ],
    },
    {
      id: "what-we-did",
      title: "מה עשינו",
      body: [
        {
          list: [
            "האתר זמין בעברית ובאנגלית, וכל דף מוגדר בשפה ובכיוון הקריאה הנכונים, כדי שקוראי מסך יקראו אותו נכון.",
            "הדפים בנויים במבנה ברור של כותרות ואזורים, כך שאפשר לדלג בין חלקי הדף בעזרת טכנולוגיה מסייעת.",
            "אפשר לנווט באתר במקלדת, והרכיב שנמצא בפוקוס מסומן במסגרת בולטת.",
            "לתמונות ולאיורים שיש בהם מידע יש תיאור טקסטואלי. איורים שהם קישוט בלבד מוסתרים מקוראי מסך.",
            "מי שהגדיר במכשיר הפחתת תנועה יקבל את האתר בלי אנימציות.",
            "האתר מותאם לגדלי מסך שונים, מטלפון ועד מחשב.",
          ],
        },
      ],
    },
    {
      id: "known-limitations",
      title: "מה עדיין לא נגיש",
      body: [
        "אלה הבעיות שאנחנו מכירים, ואנחנו עובדים על תיקונן:",
        {
          list: [
            "בחלק מהטקסטים המשניים, למשל בהדמיות של המוצר, בשורת החיבורים ובתוכן העניינים של המסמכים המשפטיים, הניגודיות בין הטקסט לרקע נמוכה מהנדרש.",
            "אין עדיין קישור ״דילוג לתוכן״ בראש הדף.",
            "במשפט המונפש בעמוד הבית, ובאזורים בודדים בדפים, הסימון לקוראי מסך עדיין לא תקין לגמרי.",
          ],
        },
      ],
    },
    {
      id: "physical",
      title: "נגישות פיזית",
      body: ["השירות שלנו ניתן באינטרנט ובטלפון, ואין לנו משרד שמקבל קהל."],
    },
    {
      id: "contact",
      title: "פניות בנושא נגישות",
      body: [
        "נתקלתם בבעיית נגישות באתר, או שיש לכם הצעה לשיפור? נשמח לשמוע. כדי שנוכל לטפל בפנייה, כדאי לציין באיזה דף הייתה הבעיה, מה ניסיתם לעשות, ובאיזה דפדפן ובאיזו טכנולוגיה מסייעת השתמשתם.",
        {
          list: [
            "רכז/ת הנגישות: {{שם רכז/ת הנגישות}}",
            "טלפון: {{טלפון לפניות נגישות}}",
            "אימייל: support@callpilot.co.il",
            "דואר: רחוב אליעזר מזל 4, ראשון לציון",
          ],
        },
      ],
    },
  ],
};

const accessibilityEn: LegalDoc = {
  meta: {
    title: "Accessibility statement | CallPilot",
    description: "What we've done to make the CallPilot website accessible, what isn't accessible yet, and how to reach us about accessibility.",
  },
  title: "Accessibility statement",
  lead: "What we've done to make the site accessible, what isn't yet, and how to reach us.",
  updated: "December 12, 2026",
  updatedIso: "2026-12-12",
  summary: [
    "We want everyone to be able to use this site, including people with disabilities.",
    "We're working to bring the site in line with Israeli Standard 5568 at level AA. Right now it partly conforms, and we list below what isn't accessible yet.",
    "Run into a problem? Write to us at support@callpilot.co.il and we'll deal with it.",
  ],
  sections: [
    {
      id: "general",
      title: "General",
      body: [
        "This statement covers the CallPilot website, which presents our service, including the [privacy policy](privacy) and the [terms of use](terms).",
        "It follows the Israeli Equal Rights for Persons with Disabilities Law, 5758-1998, and the Equal Rights for Persons with Disabilities (Service Accessibility Adjustments) Regulations, 5773-2013.",
        "This statement is published in Hebrew and English. If they differ, the Hebrew version applies.",
      ],
    },
    {
      id: "standard",
      title: "Conformance level",
      body: [
        "We're working to bring the site in line with Israeli Standard IS 5568, which is based on WCAG 2.0, at level AA.",
        "As of the date above, the site partly conforms. We checked it with an automated testing tool and by navigating it with a keyboard, on desktop and phone screens.",
      ],
    },
    {
      id: "what-we-did",
      title: "What we've done",
      body: [
        {
          list: [
            "The site is available in Hebrew and English, and every page declares its language and reading direction so screen readers read it correctly.",
            "Pages use a clear structure of headings and regions, so assistive technology can move between parts of a page.",
            "You can navigate the site with a keyboard, and the element in focus has a clear outline.",
            "Images and illustrations that carry information have a text alternative. Purely decorative ones are hidden from screen readers.",
            "If your device is set to reduce motion, the site turns its animations off.",
            "The site adapts to screen sizes from phones to desktops.",
          ],
        },
      ],
    },
    {
      id: "known-limitations",
      title: "What isn't accessible yet",
      body: [
        "These are the problems we know about, and we're working on them:",
        {
          list: [
            "Some secondary text, for example in the product illustrations, the integrations row and the contents list of the legal documents, has lower contrast against its background than required.",
            "There's no “skip to content” link at the top of the page yet.",
            "The animated sentence on the home page, and a few regions on the pages, aren't yet fully marked up for screen readers.",
          ],
        },
      ],
    },
    {
      id: "physical",
      title: "Physical accessibility",
      body: ["Our service is provided online and by phone. We don't have an office that receives the public."],
    },
    {
      id: "contact",
      title: "Accessibility contact",
      body: [
        "Found an accessibility problem on the site, or have a suggestion? We'd like to hear it. To help us deal with it, tell us which page it was on, what you were trying to do, and which browser and assistive technology you used.",
        {
          list: [
            "Accessibility coordinator: {{accessibility coordinator name}}",
            "Phone: {{accessibility contact phone}}",
            "Email: support@callpilot.co.il",
            "Post: 4 Eliezer Mazal St., Rishon LeZion, Israel",
          ],
        },
      ],
    },
  ],
};

export const legal: Record<LegalSlug, Record<Locale, LegalDoc>> = {
  privacy: { he: privacyHe, en: privacyEn },
  terms: { he: termsHe, en: termsEn },
  accessibility: { he: accessibilityHe, en: accessibilityEn },
};
