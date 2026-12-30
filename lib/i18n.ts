// Minimal i18n layer: a single dictionary keyed by dot-path, with each leaf
// carrying both the EN and TA copy. Consumers read via `useLanguage().t()`
// which resolves the path for the active language. Keeping it flat and
// co-located (rather than adding a dependency like next-intl) keeps the
// project tiny and makes the strings easy to audit.
export type Lang = "en" | "ta";

export const LANGUAGES: Lang[] = ["en", "ta"];
export const DEFAULT_LANG: Lang = "en";

type Leaf = Record<Lang, string>;
type Node = Leaf | { [key: string]: Node };

function isLeaf(node: Node): node is Leaf {
  return typeof (node as Leaf).en === "string";
}

export const DICT = {
  picker: {
    season: { en: "Season", ta: "வண்ணத் தீம்" },
    language: { en: "Language", ta: "மொழி" },
  },
  seasons: {
    spring: { en: "Spring", ta: "வசந்தம்" },
    summer: { en: "Summer", ta: "கோடை" },
    autumn: { en: "Autumn", ta: "இலையுதிர்" },
    winter: { en: "Winter", ta: "குளிர்" },
  },
  nav: {
    aria: { en: "Sections", ta: "பிரிவுகள்" },
    home: { en: "Home", ta: "முகப்பு" },
    stack: { en: "Stack", ta: "தொழில்நுட்பங்கள்" },
    experience: { en: "Experience", ta: "அனுபவம்" },
    project: { en: "Project", ta: "திட்டம்" },
    contact: { en: "Contact", ta: "தொடர்பு" },
  },
  header: {
    availability: {
      en: "Open to opportunities",
      ta: "வாய்ப்புகளுக்குத் தயார்",
    },
  },
  hero: {
    greeting: { en: "Hi, I am", ta: "வணக்கம், நான்" },
    roleLine: {
      en: "Full Stack Developer | TypeScript • React • Next.js • Node.js",
      ta: "முழு அடுக்கு மென்பொருள் உருவாக்குநர் | TypeScript • React • Next.js • Node.js",
    },
    tagline: {
      en: "EEE ’27 • Open to SDE Roles",
      ta: "EEE ’27 • SDE பணியிடங்களுக்குத் தயார்",
    },
    cv: { en: "Download CV", ta: "சுயவிவரத்தை பதிவிறக்கவும்" },
    hire: { en: "Contact me", ta: "தொடர்பு கொள்ள" },
    scroll: { en: "Scroll to explore", ta: "மேலும் பார்க்க கீழே நகர்த்தவும்" },
    keysHint: {
      en: "· hover over the keys",
      ta: "· விசைகளின் மீது சுட்டியை நகர்த்தவும்",
    },
  },
  stack: {
    title: { en: "Tech Stack", ta: "தொழில்நுட்பத் தொகுப்பு" },
    hint: {
      en: "(hint: hover over a key)",
      ta: "(குறிப்பு: விசையின் மீது சுட்டியை வைக்கவும்)",
    },
    hintMobile: {
      en: "The tools I build with.",
      ta: "நான் பயன்படுத்தும் முக்கிய தொழில்நுட்பங்கள்.",
    },
  },
  experience: {
    title: { en: "Experience", ta: "பணி அனுபவம்" },
    subtitle: {
      en: "My professional journey.",
      ta: "எனது தொழில்முறை அனுபவப் பயணம்.",
    },
  },
  projects: {
    kicker: { en: "project", ta: "திட்டம்" },
    viewMore: { en: "View more", ta: "மேலும் அறிய" },
    openSite: { en: "Visit site", ta: "தளத்தைப் பார்க்க" },
    viewCode: { en: "View code", ta: "குறியீட்டைப் பார்க்க" },
    stackLabel: { en: "Tech Stack", ta: "தொழில்நுட்பங்கள்" },
    close: { en: "Close", ta: "மூடு" },
    overview: { en: "Overview", ta: "சுருக்கம்" },
  },
  contact: {
    kicker: { en: "contact", ta: "தொடர்பு" },
    title: { en: "Let's talk?", ta: "பேசலாமா?" },
    body: {
      en: "If what you've seen interests you, the keyboard is ready for the first message.",
      ta: "எனது பணிகள் உங்களுக்குப் பிடித்திருந்தால், முதல் செய்தியை அனுப்ப தயங்காமல் தொடர்பு கொள்ளுங்கள்.",
    },
    copyEmail: { en: "Copy email", ta: "மின்னஞ்சலை நகலெடுக்க" },
    openMail: { en: "Open mailto", ta: "மின்னஞ்சல் அனுப்ப" },
    github: { en: "GitHub", ta: "GitHub" },
    linkedin: { en: "LinkedIn", ta: "LinkedIn" },
    emailToast: { en: "Email copied", ta: "மின்னஞ்சல் நகலெடுக்கப்பட்டது" },
    footer: {
      en: "© 2026 Anirudh M. All rights reserved.",
      ta: "© 2026 அனிருத் எம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    },
  },
  keyboard: {
    taglines: {
      html5: {
        en: "The bones of any page.",
        ta: "எந்த வலைப்பக்கத்திற்கும் அடிப்படை அமைப்பு.",
      },
      css3: {
        en: "What separates good from beautiful.",
        ta: "நல்ல வடிவமைப்பை அழகாக மாற்றும் நுட்பம்.",
      },
      javascript: {
        en: "Where it all started. Still here, still in charge.",
        ta: "எல்லாம் தொடங்கிய இடம்; இன்றும் வலிமையாக இயங்குகிறது.",
      },
      typescript: {
        en: "Same JS, with a seatbelt.",
        ta: "பாதுகாப்பான வகைகளுடன் கூடிய JavaScript.",
      },
      react: {
        en: "Components, components, components.",
        ta: "மீண்டும் பயன்படுத்தக்கூடிய கூறுகள் கொண்ட UI.",
      },
      python: {
        en: "Reads like English, scales like a rocket.",
        ta: "எளிதாகப் படிக்கக்கூடியது; வேகமாகச் செயல்படுவது.",
      },
      java: {
        en: "Coffee, objects, and a JVM that never quits.",
        ta: "நம்பகமான பொருள் நோக்கு நிரலாக்கமும் JVM திறனும்.",
      },
      docker: {
        en: "Same on my machine, same in production.",
        ta: "உருவாக்கும் கணினியிலும் சேவையகத்திலும் ஒரே மாதிரி இயங்கும்.",
      },
      c: {
        en: "Embedded control, sensors, and low-level logic.",
        ta: "உள்ளமைந்த கட்டுப்பாடு, உணரிகள் மற்றும் அடிப்படை தர்க்கம்.",
      },
      nextdotjs: {
        en: "React with routing, SSR, and production builds.",
        ta: "வழித்தடம், SSR மற்றும் தயாரிப்புத் திறன் கொண்ட React.",
      },
      redis: {
        en: "Queues, caching, and fast in-memory state.",
        ta: "வரிசைகள், தற்காலிக சேமிப்பு மற்றும் வேகமான நினைவகத் தரவு.",
      },
      nodedotjs: {
        en: "JavaScript on the server.",
        ta: "சேவையகப் பக்க JavaScript இயக்கி.",
      },
      express: {
        en: "Small, fast, and always routing.",
        ta: "இலகுவான, வேகமான API வழித்தடக் கட்டமைப்பு.",
      },
      mongodb: {
        en: "Documents instead of rows, JSON all the way.",
        ta: "வரிசைகளுக்குப் பதிலாக நெகிழ்வான JSON ஆவணங்கள்.",
      },
      sql: {
        en: "Ask well, answer fast.",
        ta: "தெளிவான வினாக்கள், விரைவான தரவு பதில்கள்.",
      },
    },
  },
} as const satisfies Record<string, Node>;

// Resolve a dotted path in the dictionary for a given language.
export function translate(path: string, lang: Lang): string {
  const parts = path.split(".");
  let ref: Node = DICT as unknown as Node;
  for (const p of parts) {
    if (isLeaf(ref)) return path;
    ref = (ref as { [key: string]: Node })[p];
    if (ref === undefined) return path;
  }
  if (isLeaf(ref)) return ref[lang] ?? ref.en ?? path;
  return path;
}
