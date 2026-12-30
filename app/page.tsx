"use client";

import { useState } from "react";
import FrozenKeyboard from "@/components/FrozenKeyboard";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/SectionNav";
import CopyEmail from "@/components/CopyEmail";
import SeasonPicker from "@/components/SeasonPicker";
import LanguagePicker from "@/components/LanguagePicker";
import ProjectModal, {
  type ProjectDetail,
} from "@/components/ProjectModal";
import { useLanguage } from "@/components/LanguageProvider";
import { useIsMobile } from "@/lib/useIsMobile";
import { SKILLS_FLAT } from "@/lib/skills";
import type { Lang } from "@/lib/i18n";

const EMAIL = "anirudhmadhavan13@gmail.com";

// Localised content lives in `{ en, ta }` objects inside these arrays so the
// page can be a straightforward array.map() at render time. Tech names stay
// as plain strings (they're brand names, not localised).
type Localised = { en: string; ta: string };

type Project = ProjectDetail & {
  align: "left" | "right";
  section: "project1" | "project2" | "project3" | "project4";
};

const projects: Project[] = [
  {
    num: "01",
    name: {
      en: "ArcPilot",
      ta: "ArcPilot",
    },
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Docker",
      "GitHub Actions",
      "GitHub Apps",
      "GitHub Container Registry (GHCR)",
      "AWS EC2",
      "Caddy",
      "mTLS",
    ],
    desc: {
      en: "An independently developed cloud deployment platform that imports GitHub repositories, reviews source code and build results, and deploys verified container images to private runtime nodes.",
      ta: "GitHub களஞ்சியங்களை இறக்குமதி செய்து, மூலக் குறியீடு மற்றும் உருவாக்க முடிவுகளை ஆய்வு செய்து, சரிபார்க்கப்பட்ட container படங்களைத் தனியார் runtime முனைகளில் வெளியிடும் சுயாதீனமாக உருவாக்கப்பட்ட மேகக்கணி வெளியீட்டுத் தளம்.",
    },
    details: {
      en: "Category: Cloud Deployment Platform / Developer Infrastructure\n\nArcPilot is an independently developed platform split across two independent repositories:\n• Launchpad: React-based developer console for repository imports, build reviews, and release management.\n• Cedar: TypeScript-based control plane responsible for GitHub integration, orchestration, image verification, deployment scheduling, and runtime management.\n\nArchitecture & infrastructure:\n• Containerized builds via GitHub Actions and GitHub Container Registry (GHCR).\n• Desired state and history stored in MongoDB, with asynchronous job processing via Redis and BullMQ.\n• A separate runtime agent manages Docker workloads on private runtime nodes, while Caddy handles HTTPS and edge routing with mTLS.\n\nVerification status:\nImplemented and exercised locally with fixture boundaries for GitHub, GHCR, and AWS EC2. Live cloud verification (live image publication, EC2 provisioning, billing, DNS, and public HTTPS production acceptance) remains open and unverified.",
      ta: "பிரிவு: மேகக்கணி வெளியீட்டுத் தளம் / உருவாக்குநர் உள்கட்டமைப்பு\n\nArcPilot இரண்டு தனித்தனி களஞ்சியங்களாகச் சுயாதீனமாக உருவாக்கப்பட்ட தளமாகும்:\n• Launchpad: களஞ்சிய இறக்குமதி, உருவாக்க ஆய்வு மற்றும் வெளியீட்டு மேலாண்மைக்கான React அடிப்படையிலான உருவாக்குநர் கட்டுப்பாட்டுப் பலகம்.\n• Cedar: GitHub ஒருங்கிணைப்பு, செயல்பாட்டு ஒருங்கிணைப்பு, படம் சரிபார்ப்பு, வெளியீட்டுத் திட்டமிடல் மற்றும் runtime மேலாண்மைக்கான TypeScript அடிப்படையிலான கட்டுப்பாட்டுத் தளம்.\n\nகட்டமைப்பு மற்றும் உள்கட்டமைப்பு:\n• GitHub Actions மற்றும் GitHub Container Registry (GHCR) வழியாக container உருவாக்கங்கள்.\n• நிலை மற்றும் வரலாறு MongoDB இல் சேமிக்கப்படுகிறது; ஒத்திசைவற்ற பணிகள் Redis மற்றும் BullMQ மூலம் செயல்படுத்தப்படுகின்றன.\n• தனித்த runtime முகவர் தனியார் முனைகளில் Docker பணிச்சுமைகளை நிர்வகிக்கிறது; Caddy மற்றும் mTLS மூலம் HTTPS மற்றும் எல்லை வழித்தடம் கையாளப்படுகிறது.\n\nசரிபார்ப்பு நிலை:\nGitHub, GHCR மற்றும் AWS EC2 ஆகியவற்றுக்கான மாதிரி எல்லைகளுடன் (fixtures) உள்ளூரில் செயல்படுத்தப்பட்டுச் சோதிக்கப்பட்டுள்ளது. நேரடி மேகக்கணிச் சரிபார்ப்பு (நேரடி பட வெளியீடு, EC2 வழங்கல், கட்டணம், DNS மற்றும் பொது HTTPS தயாரிப்பு ஏற்பு) இன்னும் திறந்த நிலையில் உள்ளது, சரிபார்க்கப்படவில்லை.",
    },
    repos: [
      {
        label: "Launchpad (GitHub)",
        url: "https://github.com/Anirudhm44/arcpilot-frontend",
      },
      {
        label: "Cedar (GitHub)",
        url: "https://github.com/Anirudhm44/arcpilot-backend",
      },
    ],
    badge: {
      en: "Cloud Deployment Platform / Developer Infrastructure",
      ta: "மேகக்கணி வெளியீட்டுத் தளம் / உள்கட்டமைப்பு",
    },
    highlights: [
      "typescript",
      "react",
      "nodedotjs",
      "express",
      "mongodb",
      "redis",
      "docker",
    ],
    align: "left",
    section: "project1",
  },
  {
    num: "02",
    name: {
      en: "Pre-Launch Security Toolkit",
      ta: "Pre-Launch Security Toolkit",
    },
    stack: [
      "Application Security",
      "Structured Checks",
      "AI-Assisted Prompts",
      "Report-Oriented Workflow",
    ],
    desc: {
      en: "An AI-assisted application security assessment toolkit designed to help developers identify security weaknesses and review application readiness before launch.",
      ta: "வெளியீட்டிற்கு முன் செயலியின் பாதுகாப்பு பலவீனங்களைக் கண்டறிந்து தயார்நிலையை ஆய்வு செய்ய உருவாக்குநர்களுக்கு உதவும், AI உதவியுடனான செயலிப் பாதுகாப்பு மதிப்பீட்டுக் கருவித்தொகுப்பு.",
    },
    details: {
      en: "Category: Application Security / Developer Tools\n\nThe toolkit provides structured security assessment prompts and checks covering common application security concerns, paired with a report-oriented workflow for reviewing findings prior to launch.\n\nScope & boundaries:\n• Designed as a structured developer assessment and review aid, not a fully automated penetration-testing platform.\n• Automated checks and passing tests do not prove detection of every vulnerability.\n• Implemented review workflows are distinguished from planned capabilities; see the linked GitHub repository for current implementation details.",
      ta: "பிரிவு: செயலிப் பாதுகாப்பு / உருவாக்குநர் கருவிகள்\n\nஇந்தக் கருவித்தொகுப்பு பொதுவான செயலிப் பாதுகாப்பு அபாயங்களை உள்ளடக்கிய கட்டமைக்கப்பட்ட மதிப்பீட்டு prompts மற்றும் சோதனைகளையும், கண்டறிதல்களை ஆய்வு செய்வதற்கான அறிக்கை அடிப்படையிலான பணிப்பாய்வையும் வழங்குகிறது.\n\nவரம்பு மற்றும் எல்லைகள்:\n• இது உருவாக்குநர்களுக்கான கட்டமைக்கப்பட்ட பாதுகாப்பு ஆய்வு உதவிக் கருவியாக வடிவமைக்கப்பட்டுள்ளது; முழுமையாகத் தானியங்கி penetration-testing தளம் அல்ல.\n• தானியங்கி சோதனைகளில் தேர்ச்சி பெறுவது அனைத்துப் பாதிப்புகளையும் கண்டறிந்துவிட்டது என்பதற்கான உத்தரவாதம் அல்ல.\n• செயல்படுத்தப்பட்ட பணிப்பாய்வுகள் திட்டமிடப்பட்ட திறன்களிலிருந்து தெளிவாக வேறுபடுத்தப்பட்டுள்ளன; தற்போதைய விவரங்களுக்கு இணைக்கப்பட்ட GitHub களஞ்சியத்தைப் பார்க்கவும்.",
    },
    github: "https://github.com/Anirudhm44/prelaunch-security-toolkit",
    badge: {
      en: "Application Security / Developer Tools",
      ta: "செயலிப் பாதுகாப்பு / உருவாக்குநர் கருவிகள்",
    },
    highlights: [],
    align: "right",
    section: "project2",
  },
  {
    num: "03",
    name: {
      en: "GatePass Management System",
      ta: "GatePass Management System",
    },
    stack: [
      "Microsoft Power Apps",
      "Microsoft Power Automate",
      "Microsoft SharePoint",
      "Microsoft Power BI",
      "Microsoft Teams",
      "Microsoft Outlook",
    ],
    desc: {
      en: "Centralized Microsoft Power Platform application digitizing Inward (IGP), Returnable (RGP), and Non-Returnable (NRGP) gate pass requests, approvals, reminders, and reporting.",
      ta: "உள்ளே வரும் (IGP), திரும்பக்கூடிய (RGP) மற்றும் திரும்பாத (NRGP) கேட் பாஸ் கோரிக்கைகள், ஒப்புதல்கள், நினைவூட்டல்கள் மற்றும் அறிக்கைகளை டிஜிட்டல்மயமாக்கும் Microsoft Power Platform செயலி.",
    },
    details: {
      en: "Category: Business Process Automation / Microsoft Power Platform\nClassification: Personal Portfolio Project (originated during an internship at Prodapt Solutions and showcased here with explicit permission from the Team Lead).\n\nOverview & workflow:\nDigitizes and automates the movement of materials into and out of an organization through a centralized application managing Inward (IGP), Returnable (RGP), and Non-Returnable (NRGP) gate passes.\n• Power Apps: centralized request submission interface.\n• SharePoint: request records and audit history.\n• Power Automate: department-based approval workflows, Outlook and Microsoft Teams notifications, automated pending-approval reminders, escalations, and expected return date tracking for RGP requests.\n• Power BI: dashboards monitoring gate pass activity, approval status, departmental trends, and overdue returnable items.\n\nConfidentiality note:\nPresented using sanitized, generic descriptions only. No internal company data, employee records, private SharePoint URLs, credentials, or proprietary source materials are disclosed, and this is not represented as an independently developed commercial product.",
      ta: "பிரிவு: வணிகச் செயல்முறை தானியக்கம் / Microsoft Power Platform\nவகைப்பாடு: தனிப்பட்ட போர்ட்ஃபோலியோ திட்டம் (Prodapt Solutions பயிற்சிப் பணியின் போது உருவாக்கப்பட்டு, Team Lead இன் வெளிப்படையான அனுமதியுடன் இங்கு காட்சிப்படுத்தப்படுகிறது).\n\nகண்ணோட்டம் மற்றும் பணிப்பாய்வு:\nஒரு நிறுவனத்தின் உள்ளேயும் வெளியேயும் செல்லும் பொருட்களின் இயக்கத்தை IGP, RGP மற்றும் NRGP கேட் பாஸ்கள் வழியாக ஒருங்கிணைத்துத் தானியக்கமாக்குகிறது.\n• Power Apps: கோரிக்கைகளைச் சமர்ப்பிப்பதற்கான மைய இடைமுகம்.\n• SharePoint: கோரிக்கைப் பதிவுகள் மற்றும் தணிக்கை வரலாறு.\n• Power Automate: துறை வாரியான ஒப்புதல் பணிப்பாய்வுகள், Outlook மற்றும் Microsoft Teams அறிவிப்புகள், நிலுவை ஒப்புதல்களுக்கான தானியங்கி நினைவூட்டல்கள், மேல்நிலை அறிவிப்புகள் மற்றும் RGP திரும்பும் தேதி கண்காணிப்பு.\n• Power BI: கேட் பாஸ் செயல்பாடு, ஒப்புதல் நிலை, துறைப் போக்குகள் மற்றும் தாமதமான RGP உருப்படிகளுக்கான அறிக்கைப் பலகைகள்.\n\nரகசியத்தன்மை குறிப்பு:\nபொதுவான மற்றும் சுத்திகரிக்கப்பட்ட விவரங்கள் மட்டுமே இங்கு பகிரப்பட்டுள்ளன. நிறுவனத்தின் உள் தரவு, ஊழியர் விவரங்கள், தனியார் SharePoint URLகள், கடவுச்சொற்கள் அல்லது உரிமம் கொண்ட மூலக் குறியீடு எதுவும் வெளியிடப்படவில்லை. இது தனிப்பட்ட வணிகத் தயாரிப்பாகக் கூறப்படவில்லை.",
    },
    badge: {
      en: "June - July 2025",
      ta: "ஜூன் - ஜூலை 2025",
    },
    highlights: [],
    align: "left",
    section: "project3",
  },
  {
    num: "04",
    name: {
      en: "ESP32-Based Industrial CO₂ Capture Prototype Using an Activated Carbon Filter and Automated Airflow Control",
      ta: "செயல்படுத்தப்பட்ட கார்பன் வடிகட்டி மற்றும் தானியங்கி காற்றோட்டக் கட்டுப்பாட்டுடன் கூடிய ESP32 அடிப்படையிலான தொழில்துறை CO₂ பிடிப்பு முன்மாதிரி",
    },
    stack: [
      "ESP32",
      "Embedded C",
      "NDIR CO₂ Sensor",
      "Activated Carbon Filter",
      "OLED Display",
      "Relay Module",
      "Solenoid Valve",
      "DC Fans",
      "Power Electronics",
      "Sensor Integration",
    ],
    desc: {
      en: "Experimental ESP32-based prototype integrating an activated carbon filter, automated airflow control, and real-time NDIR CO₂ monitoring on an OLED display.",
      ta: "செயல்படுத்தப்பட்ட கார்பன் வடிகட்டி, தானியங்கி காற்றோட்டக் கட்டுப்பாடு மற்றும் OLED திரையில் நேரடி NDIR CO₂ கண்காணிப்பு ஆகியவற்றை ஒருங்கிணைக்கும் சோதனை ESP32 முன்மாதிரி.",
    },
    details: {
      en: "Category: Embedded Systems / IoT / Research Project\n\nHardware & integration:\nCombines an ESP32 microcontroller, an NDIR CO₂ sensor, inlet and outlet DC fans, a relay module, a solenoid valve, a power supply, a buck converter, an activated carbon filter, and an OLED display.\n\nOperation:\nEmbedded C controls the airflow sequence and sensor-data display. The prototype operates an inlet fan for a predefined period, followed by an outlet fan, while the NDIR sensor monitors outlet CO₂ concentration and displays measurements in real time on the OLED screen.\n\nExperimental status:\nThis is an experimental research prototype demonstrating embedded control, gas sensing, automated airflow management, and hardware integration — not a commercially validated industrial carbon capture system. Measured sensor readings are distinct from proven CO₂ capture performance; no capture efficiency, removal percentages, or capacity figures are claimed without comparable inlet and outlet measurements and supporting experimental evidence.",
      ta: "பிரிவு: உள்ளமைந்த அமைப்புகள் / IoT / ஆராய்ச்சித் திட்டம்\n\nவன்பொருள் ஒருங்கிணைப்பு:\nESP32 நுண்கட்டுப்பாட்டி, NDIR CO₂ உணரி, உள்ளீட்டு மற்றும் வெளியீட்டு DC விசிறிகள், ரிலே தொகுதி, சோலனாய்டு வால்வு, மின் வழங்கி, பக் மாற்றி, செயல்படுத்தப்பட்ட கார்பன் வடிகட்டி மற்றும் OLED திரை ஆகியவற்றை ஒருங்கிணைக்கிறது.\n\nசெயல்பாடு:\nEmbedded C நிரல் காற்றோட்ட வரிசையையும் உணரித் தரவுக் காட்சியையும் கட்டுப்படுத்துகிறது. முன்வரையறுக்கப்பட்ட நேரத்திற்கு உள்ளீட்டு விசிறி இயங்கிய பின் வெளியீட்டு விசிறி இயங்குகிறது; NDIR உணரி வெளியீட்டு CO₂ அளவை நேரடியாகக் கண்காணித்து OLED திரையில் காட்டுகிறது.\n\nசோதனை நிலை:\nஇது உள்ளமைந்த கட்டுப்பாடு, வாயு உணர்தல், தானியங்கி காற்றோட்ட மேலாண்மை மற்றும் வன்பொருள் ஒருங்கிணைப்பைக் காட்டும் சோதனை ஆராய்ச்சி முன்மாதிரியாகும்; வணிகரீதியாக நிரூபிக்கப்பட்ட தொழில்துறை கார்பன் பிடிப்பு அமைப்பு அல்ல. அளவிடப்பட்ட உணரி மதிப்புகள் நிரூபிக்கப்பட்ட CO₂ பிடிப்புத் திறனுக்குச் சமமானவை அல்ல; ஒப்பிடக்கூடிய உள்ளீட்டு மற்றும் வெளியீட்டு அளவீடுகள் மற்றும் சோதனைச் சான்றுகள் இல்லாமல் பிடிப்புத் திறன் சதவீதங்கள் எதுவும் கூறப்படவில்லை.",
    },
    badge: {
      en: "Embedded Systems / IoT / Research",
      ta: "உள்ளமைந்த அமைப்புகள் / IoT / ஆராய்ச்சி",
    },
    highlights: ["c"],
    align: "right",
    section: "project4",
  },
];

const experiences: Array<{
  role: Localised;
  company: string;
  period: Localised;
  location: Localised;
  summary: Localised;
  bullets: Localised[];
  stack: string[];
}> = [
  {
    role: {
      en: "Delivery Intern – Microsoft Power Platform",
      ta: "Delivery Intern – Microsoft Power Platform",
    },
    company: "Prodapt Solutions Private Limited",
    period: { en: "June 2025 – July 2025", ta: "ஜூன் 2025 – ஜூலை 2025" },
    location: { en: "Chennai, Tamil Nadu", ta: "சென்னை, தமிழ்நாடு" },
    summary: {
      en: "Delivery internship on Microsoft Power Platform focused on digitising gate-pass processes.",
      ta: "கேட் பாஸ் செயல்முறைகளை டிஜிட்டல்மயமாக்குவதில் கவனம் செலுத்திய Microsoft Power Platform பயிற்சிப் பணி.",
    },
    bullets: [
      {
        en: "Contributed to the design and implementation of a GatePass Management System on Microsoft Power Platform digitizing Inward (IGP), Returnable Outward (RGP), and Non-Returnable Outward (NRGP) gate passes. Also showcased in the main Projects section with explicit Team Lead permission.",
        ta: "IGP, RGP மற்றும் NRGP கேட் பாஸ்களை டிஜிட்டல்மயமாக்கும் GatePass Management System வடிவமைப்பு மற்றும் செயல்படுத்தலில் பங்களித்தேன். Team Lead இன் வெளிப்படையான அனுமதியுடன் முதன்மைத் திட்டங்கள் பிரிவிலும் காட்சிப்படுத்தப்பட்டுள்ளது.",
      },
      {
        en: "Built a Power Apps front end with conditional field logic by gate pass type, backed by SharePoint Online lists holding multi-stage approval records and status tracking.",
        ta: "கேட் பாஸ் வகைக்கேற்ப நிபந்தனைப் புலத் தர்க்கத்துடன் கூடிய Power Apps முகப்புப் பக்கத்தையும், பல-நிலை ஒப்புதல் பதிவுகள் மற்றும் நிலை கண்காணிப்புக்காக SharePoint Online பட்டியல்களையும் உருவாக்கினேன்.",
      },
      {
        en: "Automated routing, Outlook/Teams approvals, escalations, and overdue RGP reminders with Power Automate.",
        ta: "வழித்தடம், Outlook/Teams ஒப்புதல்கள், மேல்நிலை அறிவிப்புகள் மற்றும் தாமதமான RGP நினைவூட்டல்களை Power Automate மூலம் தானியக்கமாக்கினேன்.",
      },
      {
        en: "Built Power BI dashboards for pass volumes, departmental trends, and pending or overdue requests.",
        ta: "பாஸ் எண்ணிக்கை, துறை வாரியான போக்குகள் மற்றும் நிலுவை அல்லது தாமதமான கோரிக்கைகளுக்கான Power BI அறிக்கைப் பலகைகளை உருவாக்கினேன்.",
      },
    ],
    stack: [
      "Microsoft Power Platform",
      "Power Apps",
      "Power Automate",
      "Power BI",
      "SharePoint Online",
    ],
  },
];

function pick<T>(loc: { en: T; ta: T }, lang: Lang): T {
  return loc[lang];
}

// Hero name split per word so each can rise independently. Whitespace
// preserved as its own span so the line wraps naturally if needed.
function HeroWord({
  text,
  delay,
  className = "",
}: {
  text: string;
  delay: number;
  className?: string;
}) {
  return (
    <span className={`hero-word ${className}`}>
      <span style={{ animationDelay: `${delay}ms` }}>{text}</span>
    </span>
  );
}

export default function Home() {
  const { t, lang } = useLanguage();
  const isMobile = useIsMobile();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <SmoothScroll>
      <div className="relative">
        {/* Desktop: persistent 3D scene fullscreen behind content. On mobile
            the canvas lives inside the hero instead (see below) so it scrolls
            away and the rest of the page is clean, fast 2D. */}
        {!isMobile && (
          <div className="fixed inset-0 z-0">
            <FrozenKeyboard />
          </div>
        )}

        {/* Header */}
        <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-10 md:px-14 py-5 flex items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <span
              data-cursor="hover"
              className="text-sm font-semibold tracking-tight text-ice-100 whitespace-nowrap"
            >
              Anirudh M
            </span>
            {/* Wrapper (not the pill itself) carries the hide: .status-pill
                hard-sets display:inline-flex, which beats Tailwind's .hidden
                due to CSS source order, so hiding must happen on a parent. */}
            <span className="hidden md:inline-flex">
              <span className="status-pill">{t("header.availability")}</span>
            </span>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <SeasonPicker />
            <span className="hidden md:inline-flex">
            <a
              href="https://github.com/Anirudhm44"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="frost-btn !py-1.5 !px-3 !text-xs"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
                <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span>GitHub</span>
            </a>
            </span>
            <LanguagePicker />
          </div>
        </header>

        <SectionNav />

        <main className="relative z-10 pointer-events-none">
          {/* Hero */}
          <section
            data-kb-section="hero"
            className="min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14"
          >
            {/* Mobile-only 3D centerpiece. Lives inside the hero (scrolls away
                with it) and takes pointer events so keycaps are tappable. */}
            {isMobile && (
              <div className="w-full h-[34vh] mt-12 -mb-4 pointer-events-auto">
                <FrozenKeyboard mobile />
              </div>
            )}
            <div className="mt-2 md:mt-20">
              <p
                className="text-[11px] uppercase tracking-[0.3em] text-ice-300 mb-5 fade-in-up"
                style={{ ["--d" as string]: "0ms" }}
              >
                {t("hero.greeting")}
              </p>
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[8.5rem] font-bold tracking-[-0.03em] text-ice-50 leading-[0.92] whitespace-nowrap">
                <HeroWord text="Anirudh" delay={120} />
                <br />
                <HeroWord text="M" delay={260} className="text-ice-400" />
              </h1>
              <p
                className="mt-8 text-base sm:text-lg md:text-xl text-ice-200 max-w-xl md:max-w-[20rem] lg:max-w-xl leading-relaxed fade-in-up"
                style={{ ["--d" as string]: "520ms" }}
              >
                {t("hero.roleLine")}
                <br />
                {t("hero.tagline")}
              </p>

              {/* CTAs */}
              <div
                className="mt-10 flex flex-wrap items-center gap-3 md:max-w-[20rem] lg:max-w-none pointer-events-auto fade-in-up"
                style={{ ["--d" as string]: "700ms" }}
              >
                <a
                  href="/cv_en.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn frost-btn--primary"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                    <path d="M14 3v5h5" />
                  </svg>
                  {t("hero.cv")}
                </a>
                <button
                  type="button"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn"
                  onClick={() =>
                    document
                      .querySelector<HTMLElement>(
                        '[data-kb-section="contact"]'
                      )
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  {t("hero.hire")}
                </button>
                {/* Mobile-only full-width break: forces the social icons onto
                    their own row below the two primary buttons. Hidden on md+
                    so desktop keeps everything on a single line. */}
                <div className="basis-full h-0 md:hidden" aria-hidden />
                <a
                  href="https://linkedin.com/in/anirudhm4"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/Anirudhm44"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Animated scroll indicator at bottom */}
            <div
              className="mt-10 md:mt-auto flex items-center gap-3 fade-in-up"
              style={{ ["--d" as string]: "900ms" }}
            >
              <span className="scroll-indicator">
                <span>{t("hero.scroll")}</span>
                <span className="scroll-indicator__rail" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.25em] text-ice-400 hidden sm:inline">
                {t("hero.keysHint")}
              </span>
            </div>
          </section>

          {/* Stack — desktop relies on the 200vh scroll + sticky title while
              the keyboard does the talking on hover. On mobile (md:) that
              choreography is gone, so we drop the tall scroll and render a
              real, legible skills grid with the same taglines. */}
          <section
            data-kb-section="stack"
            className="relative md:min-h-[200vh] p-6 sm:p-10 md:p-14"
          >
            <div className="relative md:h-[150vh]">
              <div className="md:sticky md:top-28 text-center">
                <Reveal>
                  <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                    {t("stack.title")}
                  </h2>
                </Reveal>
                <Reveal delay={120}>
                  <p className="mt-3 text-sm sm:text-base text-ice-400">
                    <span className="hidden md:inline">{t("stack.hint")}</span>
                    <span className="md:hidden">{t("stack.hintMobile")}</span>
                  </p>
                </Reveal>
              </div>

              {/* Mobile skills grid (recovers the hover interaction as static
                  content the keyboard can't surface on touch). */}
              {isMobile && (
                <div className="md:hidden mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pointer-events-auto">
                  {SKILLS_FLAT.map((s) => (
                    <div
                      key={s.slug}
                      className="flex items-start gap-3 rounded-xl bg-ink-1/70 backdrop-blur-sm border border-ink-3 p-4"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill={`#${s.hex}`}
                        className="flex-none mt-0.5"
                        aria-hidden
                      >
                        <path d={s.path} />
                      </svg>
                      <div>
                        <p className="text-ice-50 font-medium text-sm">
                          {s.title}
                        </p>
                        <p className="text-ice-400 text-xs mt-0.5 leading-snug">
                          {t(`keyboard.taglines.${s.slug}`)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Experience — title is sticky at top-24 (feels anchored) but sits
              BEHIND the cards (z-0 vs. card wrapper's z-10), so as you scroll
              the card slides over the title. The section has no extra filler
              beyond the cards, so when you scroll past the last card the
              section ends and the title un-pins and exits the viewport at the
              same time — giving the "anchored then both disappear" feel. */}
          <section
            data-kb-section="experience"
            className="relative p-6 sm:p-10 md:p-14 pb-24"
          >
            <div className="sticky top-24 sm:top-28 text-center mb-12 sm:mb-16 z-0">
              <Reveal>
                <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                  {t("experience.title")}
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-3 text-sm sm:text-base text-ice-300">
                  {t("experience.subtitle")}
                </p>
              </Reveal>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              {experiences.map((exp, idx) => (
                <Reveal
                  key={`${exp.company}-${idx}`}
                  delay={idx * 120}
                  as="article"
                  className="relative rounded-2xl bg-ink-1/75 backdrop-blur-md border border-ink-3 p-6 sm:p-8 md:p-10 pointer-events-auto shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
                >
                  <header className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-ice-50 tracking-tight">
                        {pick(exp.role, lang)}
                      </h3>
                      <p className="text-ice-400 font-medium mt-1">
                        {exp.company}
                        <span className="text-ice-500/80 font-normal">
                          {" · "}
                          {pick(exp.location, lang)}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ice-100 px-3 py-1 rounded-full border border-ice-700/70 bg-ink-2/60 whitespace-nowrap">
                      {pick(exp.period, lang)}
                    </span>
                  </header>

                  <p className="text-ice-200 leading-relaxed mb-5">
                    {pick(exp.summary, lang)}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {exp.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-ice-100 leading-relaxed"
                      >
                        <span className="mt-[0.65em] flex-none w-1.5 h-1.5 rounded-full bg-ice-400" />
                        <span>{pick(b, lang)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Projects */}
          {projects.map((p) => (
            <section
              key={p.num}
              data-kb-section={p.section}
              data-kb-highlights={(p.highlights ?? []).join(",")}
              className="relative py-24 md:min-h-screen flex items-center px-5 sm:px-10 md:px-14 overflow-hidden"
            >
              <span
                aria-hidden
                className={`watermark hidden md:block top-1/2 -translate-y-1/2 ${
                  p.align === "left" ? "right-[-2vw]" : "left-[-2vw]"
                }`}
              >
                {p.num}
              </span>

              <div
                className={
                  p.align === "left"
                    ? "max-w-xl relative"
                    : // Right-aligned cards get extra right padding on md+ so
                      // the action buttons ("View more") don't sit under the
                      // fixed SectionNav dots on the right edge. On mobile they
                      // collapse to a normal left-aligned full-width card.
                      "max-w-xl relative md:ml-auto md:text-right md:mr-16 lg:mr-24"
                }
              >
                <Reveal>
                  <p className="font-mono text-sm text-ice-400 mb-3">
                    {p.num} · {t("projects.kicker")}
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h2
                    className={
                      p.num === "04"
                        ? "text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-ice-50 leading-[1.15] mb-4"
                        : "text-3xl sm:text-5xl font-semibold tracking-tight text-ice-50 leading-[1.05] mb-4"
                    }
                  >
                    {pick(p.name, lang)}
                  </h2>
                </Reveal>
                {p.badge ? (
                  <Reveal delay={140}>
                    <span className="inline-block text-[10px] uppercase tracking-widest text-ice-300 border border-ice-700 rounded-full px-2 py-0.5 mb-4">
                      {pick(p.badge, lang)}
                    </span>
                  </Reveal>
                ) : null}
                <Reveal delay={180}>
                  <p className="text-base sm:text-lg text-ice-200 leading-relaxed mb-6">
                    {pick(p.desc, lang)}
                  </p>
                </Reveal>
                <Reveal delay={260}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex flex-wrap gap-1.5 md:justify-end pointer-events-auto mb-5"
                        : "flex flex-wrap gap-1.5 pointer-events-auto mb-5"
                    }
                  >
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={320}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex md:justify-end pointer-events-auto"
                        : "flex pointer-events-auto"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      data-cursor="hover"
                      data-magnetic
                      className="frost-btn"
                    >
                      {t("projects.viewMore")}
                      <svg
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </Reveal>
              </div>
            </section>
          ))}

          {/* Contact — copy pinned to the left so the (large, hero-posed)
              keyboard on the right has room to bob its random keys. */}
          <section
            data-kb-section="contact"
            className="relative py-24 md:min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14 overflow-hidden"
          >
            <div className="max-w-xl relative">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">
                  {t("contact.kicker")}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ice-50 mb-6">
                  {t("contact.title")}
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="text-ice-200 mb-10">{t("contact.body")}</p>
              </Reveal>
              <Reveal delay={240}>
                <div className="flex flex-wrap gap-3 pointer-events-auto">
                  <CopyEmail
                    email={EMAIL}
                    className="frost-btn frost-btn--primary"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                    {t("contact.copyEmail")}
                  </CopyEmail>
                  <a
                    href={`mailto:${EMAIL}`}
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.openMail")}
                  </a>
                  <a
                    href="https://github.com/Anirudhm44"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.github")}
                  </a>
                  <a
                    href="https://linkedin.com/in/anirudhm4"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.linkedin")}
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={320}>
              <p className="mt-14 text-[11px] uppercase tracking-[0.25em] text-ice-400">
                {t("contact.footer")}
              </p>
            </Reveal>
          </section>
        </main>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </SmoothScroll>
  );
}
