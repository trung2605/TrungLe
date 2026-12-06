import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaDownload, FaGithub, FaArrowRight,
  FaRocket, FaLaptopCode,
  FaStore, FaUserCheck, FaExternalLinkAlt
} from "react-icons/fa";
import { personalInfo, allSkillsData } from "../../data";
import NewAvatar from "../../assets/information/image.png";
import TechIcon from "../../common/TechIcon";
import { useTranslatedData } from "../../hooks/useTranslatedData";
import { useTranslation } from "react-i18next";
import CountUp from "../../animations/CountUp";
import GitHubStats from "./GitHubStats";
import Testimonials from "./Testimonials";
import InteractiveDecodeShowcase from "./InteractiveDecodeShowcase";
import {
  SpinningStickerBadge,
  WordReveal,
  MagneticWrap,
  KenBurnsSlides,
  ScrollFlyIn,
  Tilt3DCard,
  ScrollHorizontalLane,
  ScrollParallaxFloat,
} from "../../animations/InteractiveEffects";

const TECH_MARQUEE = [
  "BRD / SRS (374 Atomic FRs)", "BPMN 2.0 & VP UML (460+)", "Figma Wireframing (79+)", "SQL & PostgreSQL (97 Tables)",
  "UAT (8,872 Test Cases)", "Jira (16 Sprints · 525d)", "Postman API & VietQR Flows", "Java Spring Boot", ".NET 8 Clean Architecture",
  "Playwright E2E (320+)", "User Stories & Acceptance Criteria"
];

const TECH_MARQUEE_REVERSE = [
  "Stakeholder Elicitation", "Gap Analysis (As-Is / To-Be)", "Zero-Manage Rule (Karl Wiegers)",
  "4-State Order FSM", "Requirements Traceability Matrix", "Agile / Scrum & Kanban",
  "Excel Pivot & Looker Studio", "IELTS Academic 6.0", "Fintech & Multi-Role SaaS"
];

const HORIZONTAL_FILMSTRIP_ITEMS = [
  {
    code: "BA CASE // 01",
    accent: "#F5C242",
    badge: "61 FRS • 57 UCS • 86 VP UML",
    titleVi: "Biensovip.com — Chuyển Đổi Số Sàn Biển Số Quốc Gia",
    titleEn: "Biensovip.com — National Marketplace BA Case Study",
    descVi: "61 Atomic FRs, 86 sơ đồ VP, 61 bảng PostgreSQL, VietQR <0.5s & 2.980 ca test 100% Pass (MVP 30 ngày).",
    descEn: "61 Atomic FRs, 86 VP UMLs, 61-table PostgreSQL ERD, <0.5s VietQR & 2,980 TCs 100% Pass (30-day MVP).",
    img: "/docs/images/biensovip_home_real.png",
    to: "/projects/26",
  },
  {
    code: "BA CASE // 02",
    accent: "#A7E8BD",
    badge: "141 FRS • BPMN 2.0 • 2,512 TCS",
    titleVi: "BrandHub — Đặc Tả SRS & UAT Hệ Sinh Thái SaaS Đa Kênh",
    titleEn: "BrandHub — 141-FR SRS & UAT for Omnichannel SaaS",
    descVi: "141 Atomic FRs, 150+ VP UML, 97 PG + 52 Mongo, 79 Mobile screens & 2.512 ca UAT (100% R3) + 320+ E2E.",
    descEn: "141 Atomic FRs, 150+ VP UMLs, 97 PG + 52 Mongo, 79 Mobile screens & 2,512 UAT TCs + 320+ E2E.",
    img: "/docs/images/DA-D19-06.png",
    to: "/projects/14",
  },
  {
    code: "BA CASE // 03",
    accent: "#FCE7F3",
    badge: "116 FRS • 143 VP UML • 2,088 TCS",
    titleVi: "The MC Hub — Phân Tích Sản Phẩm EdTech Luyện Giọng AI",
    titleEn: "The MC Hub — AI Voice EdTech Product Analysis",
    descVi: "116 Atomic FRs, 143 VP UML 2.5, 51 Mongo collections, 87 MCs (2.400+ phiên) & 2.088 ca kiểm thử.",
    descEn: "116 Atomic FRs, 143 VP UML 2.5, 51 Mongo collections, 87 MCs (2,400+ sessions) & 2,088 test cases.",
    img: "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579575/my-website/assets/projects/screenshots/01-landing.png",
    to: "/projects/11",
  },
  {
    code: "BA CASE // 04",
    accent: "#DBEAFE",
    badge: "56 FRS • 81 VP UML • 42 PG TABLES",
    titleVi: "Job Finder — Đặc Tả Luồng Tuyển Dụng 3 Tác Nhân & PayOS",
    titleEn: "Job Finder — 3-Actor Recruitment & PayOS Billing Spec",
    descVi: "56 Atomic FRs, 81 sơ đồ VP, 42 bảng PostgreSQL 16, AI CV-JD P@5=89,6% & RTM 6 chiều trên 1.292 TCs.",
    descEn: "56 Atomic FRs, 81 VP UMLs, 42 PG 16 tables, AI CV-JD P@5=89.6% & 6-way RTM across 1,292 TCs.",
    img: "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579568/my-website/assets/projects/screenshots/yfy17yiopbaz9vlzvv1m.png",
    to: "/projects/1",
  },
  {
    code: "BA CASE // 05",
    accent: "#FDE68A",
    badge: "ICTA 2026 • 300-CASE BENCHMARK",
    titleVi: "ThreadLearn — Phân Tích Dữ Liệu Lỗi & Công Bố ICTA 2026",
    titleEn: "ThreadLearn — Defect Root Cause & ICTA 2026 Paper",
    descVi: "Chuẩn hóa kho 2.050 tài liệu & benchmark 300 ca trên 8 nhóm lỗi JS đạt 73,3% (vượt GPT-3.5 65,0%).",
    descEn: "Curated 2,050-doc RAG & 300-case benchmark across 8 JS defect types to 73.3% accuracy (ICTA 2026).",
    img: "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579605/my-website/assets/projects/screenshots/slide_07_pipeline.png",
    to: "/projects/24",
  },
  {
    code: "BA CASE // 06",
    accent: "#A7E8BD",
    badge: "WINNER SIT SINGAPORE • IELTS 6.0",
    titleVi: "ĐH FPT (GPA 3.4/4.0) & Quán Quân SIT Singapore 2026",
    titleEn: "FPT University (GPA 3.4/4.0) & SIT Singapore Winner",
    descVi: "Tốt nghiệp 12/2026, thực tập FPT Software, IELTS 6.0 viết SRS song ngữ & Giải Nhất tại SIT Singapore.",
    descEn: "Grad 12/2026, FPT Software Intern, IELTS 6.0 bilingual SRS author & 1st Place at SIT Singapore.",
    img: "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579587/my-website/assets/prizes/2026_1_HackathonCV_1.jpg",
    to: "/achievements",
  },
];

const MALAYSIA_PHOTO =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962693/my-website/assets/educationMemories/Malaysia_Memory.jpg";
const FPT_PHOTO =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962692/my-website/assets/educationMemories/FPT_Memory_1.jpg";
const HACKATHON_PHOTO =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579587/my-website/assets/prizes/2026_1_HackathonCV_1.jpg";
const MC_STAGE_PHOTO =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962626/my-website/assets/about/Img1.jpg";

const FLAGSHIP_FOLDERS = [
  {
    num: "01",
    id: 26,
    date: "BA CASE STUDY #01 • FINTECH & MARKETPLACE",
    title: "Biensovip.com",
    subtitleVi: "Khảo sát As-Is / To-Be trực tiếp với chủ doanh nghiệp: biên soạn 61 Atomic FRs, 57 Use Cases & 51 Business Rules, dựng 86 sơ đồ Visual Paradigm UML/ERD, thiết kế 61 bảng PostgreSQL, máy trạng thái 4-state FSM, đối soát cọc VietQR <0.5s và nghiệm thu 2.980 ca kiểm thử (100% Pass).",
    subtitleEn: "Stakeholder As-Is / To-Be discovery to 30-day live MVP: 61 Atomic FRs, 57 Use Cases & 51 Business Rules, 86 Visual Paradigm UML/ERD diagrams, 61 PostgreSQL tables, 4-state Order FSM, <0.5s VietQR deposit flow, and 2,980 verified test cases (100% Pass).",
    tabBg: "#2563EB",
    tabColor: "#FFFFFF",
    folderBg: "#18181B",
    folderColor: "#FFFFFF",
    subColor: "#A1A1AA",
    metaColor: "#D4D4D8",
    shot1: "/docs/images/biensovip_home_real.png",
    shot2: "/docs/images/biensovip_real_dashboard.png",
    slides: [
      "/docs/images/biensovip_home_real.png",
      "/docs/images/biensovip_real_plates.png",
      "/docs/images/biensovip_real_dashboard.png",
      "/docs/images/biensovip_real_fengshui.png",
    ],
    liveUrl: "https://biensovip.com",
    metrics: ["61 FRs · 86 VP UML", "4-State Order FSM", "2,980 TCs (100% Pass)"],
  },
  {
    num: "02",
    id: 14,
    date: "BA CASE STUDY #02 • MULTI-ROLE SAAS & BPMN",
    title: "BrandHub Platform",
    subtitleVi: "Chuẩn hóa 141 Atomic FRs, 141 Use Cases (UC-001–UC-141), 65 Business Rules, 60 Messages trên 6 vai trò; vẽ BPMN 2.0 duyệt 3 bước, 150+ sơ đồ Visual Paradigm, Dual-DB (97 bảng PostgreSQL 17 + 52 MongoDB 7), Figma 79 màn hình Mobile & 2.512 ca UAT (100% Pass Vòng 3).",
    subtitleEn: "Standardized 141 Atomic FRs, 141 Use Cases (UC-001–UC-141), 65 Business Rules & 60 Messages across 6 roles; modeled BPMN 2.0 3-step approvals, 150+ Visual Paradigm figures, Dual-DB (97 PG 17 + 52 Mongo 7), 79 Mobile screens, and 2,512 UAT TCs (100% R3 Pass).",
    tabBg: "#18181B",
    tabColor: "#FFFFFF",
    folderBg: "#2563EB",
    folderColor: "#FFFFFF",
    subColor: "#DBEAFE",
    metaColor: "#EFF6FF",
    shot1: "/docs/images/DA-D19-01.png",
    shot2: "/docs/images/DA-D19-03.png",
    slides: [
      "/docs/images/DA-D19-01.png",
      "/docs/images/DA-D19-03.png",
      "/docs/images/DA-D19-04.png",
      "/docs/images/DA-D19-12.png",
    ],
    liveUrl: "https://brandhub.id.vn",
    metrics: ["141 FRs · 150+ VP UML", "97 PG + 52 Mongo", "2,512 TCs + 320+ E2E"],
  },
  {
    num: "03",
    id: 11,
    date: "BA CASE STUDY #03 • EDTECH PRODUCT & UML",
    title: "The MC Hub",
    subtitleVi: "Khảo sát 50+ chuyên gia MC để chuẩn hóa 116 Atomic FRs, 65 Business Rules trên 9 phân hệ, dựng 143 sơ đồ Visual Paradigm UML 2.5 & 116 UI Screen Layouts, 51 MongoDB Collections — thu hút 87 MC (2.400+ phiên luyện tập) & 2.088 ca test (100% Pass).",
    subtitleEn: "Domain discovery with 50+ MCs into 116 Atomic FRs, 65 Business Rules across 9 subsystems, 143 Visual Paradigm UML 2.5 diagrams & 116 UI layouts, 51 MongoDB collections — onboarding 87 MCs (2,400+ sessions) & 2,088 verified TCs.",
    tabBg: "#F5C242",
    tabColor: "#18181B",
    folderBg: "#F5C242",
    folderColor: "#18181B",
    subColor: "#3F3F46",
    metaColor: "#18181B",
    shot1: "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579575/my-website/assets/projects/screenshots/01-landing.png",
    shot2: "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579578/my-website/assets/projects/screenshots/01-dashboard-full.png",
    slides: [
      "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579575/my-website/assets/projects/screenshots/01-landing.png",
      "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579578/my-website/assets/projects/screenshots/01-dashboard-full.png",
      "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579580/my-website/assets/projects/screenshots/04-voice-library.png",
    ],
    liveUrl: "https://mc-voice-training.vercel.app/",
    metrics: ["116 FRs · 143 VP UML", "87 MCs · 2,400+ Sessions", "2,088 TCs (100% Pass)"],
  },
  {
    num: "04",
    id: 1,
    date: "BA CASE STUDY #04 • HR-TECH & PAYOS BILLING",
    title: "Job Finder Platform",
    subtitleVi: "Phân tích nghiệp vụ tuyển dụng 3 tác nhân: biên soạn 56 Atomic FRs (Zero-Manage Rule), Planguage NFRs, 65 mã thông báo, 81 sơ đồ Visual Paradigm & ERD vật lý 42 bảng PostgreSQL 16; AI khớp CV–JD đạt P@5 = 89,6% & RTM 6 chiều 1-to-1 trên 1.292 ca kiểm thử.",
    subtitleEn: "3-actor hiring workflow analysis: 56 Atomic FRs (Zero-Manage Rule), Planguage NFRs, 65-code catalog, 81 Visual Paradigm UMLs & 42-table PostgreSQL 16 Physical ERD; AI CV–JD matching at P@5 = 89.6% & 6-way 1-to-1 RTM across 1,292 test cases.",
    tabBg: "#18A96B",
    tabColor: "#FFFFFF",
    folderBg: "#18A96B",
    folderColor: "#FFFFFF",
    subColor: "#ECFDF5",
    metaColor: "#D1FAE5",
    shot1: "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579568/my-website/assets/projects/screenshots/yfy17yiopbaz9vlzvv1m.png",
    shot2: "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783870959/my-website/assets/projects/screenshots/1-job-finder.png",
    slides: [
      "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579568/my-website/assets/projects/screenshots/yfy17yiopbaz9vlzvv1m.png",
      "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783870959/my-website/assets/projects/screenshots/1-job-finder.png",
    ],
    liveUrl: "https://fe-jobfinder.vercel.app/",
    metrics: ["56 FRs · 81 VP UML", "42 PG Tables · P@5=89.6%", "1,292 TCs (6-Way RTM)"],
  },
];

const STAMP_SKILLS = [
  { labelVi: "Khảo Sát & Đặc Tả BRD / SRS", labelEn: "Elicitation & BRD / SRS", bg: "#F5C242", color: "#18181B", icon: "📋" },
  { labelVi: "BPMN 2.0, UML & 4-State FSM", labelEn: "BPMN 2.0, UML & 4-State FSM", bg: "#18A96B", color: "#FFFFFF", icon: "🔀" },
  { labelVi: "SQL, ERD & Phân Tích API", labelEn: "SQL, ERD & API Specs", bg: "#2563EB", color: "#FFFFFF", icon: "🗄️" },
  { labelVi: "Figma Prototype & UAT 2.5K+", labelEn: "Figma Prototype & UAT 2.5K+", bg: "#EC4899", color: "#FFFFFF", icon: "✅" },
];

const SkillBar = ({ skill }) => (
  <div style={{ marginBottom: '14px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
      <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-ink)' }}>{skill.name}</span>
      <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-ink-soft)' }}>{skill.level}%</span>
    </div>
    <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--color-surface-soft)', border: '1.5px solid var(--color-border-strong)', borderRadius: '4px', overflow: 'hidden' }}>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
        style={{ height: '100%', backgroundColor: '#18A96B' }}
      />
    </div>
  </div>
);

const Home = () => {
  const prefersReducedMotion = useReducedMotion();
  const { t, i18n } = useTranslation();
  const isEn = (i18n?.language || 'vi').startsWith('en');
  const { skills } = useTranslatedData();
  const [activeFolderIndex, setActiveFolderIndex] = useState(0);
  const [heroParallax, setHeroParallax] = useState({ x: 0, y: 0 });
  const [showMoreTech, setShowMoreTech] = useState(false);
  const [showIdentityDossier, setShowIdentityDossier] = useState(false);

  const handleHeroPointerMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroParallax({ x: nx, y: ny });
  };

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: prefersReducedMotion ? 0 : delay, duration: prefersReducedMotion ? 0.01 : 0.5, ease: [0.16, 1, 0.3, 1] },
  });

  const activeFolder = FLAGSHIP_FOLDERS[activeFolderIndex] || FLAGSHIP_FOLDERS[0];

  return (
    <div>
      {/* ============================================================
          1. ROBIN CENTERPIECE HERO SECTION + MOUSE DEPTH PARALLAX
         ============================================================ */}
      <section
        itemScope
        itemType="https://schema.org/Person"
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={() => setHeroParallax({ x: 0, y: 0 })}
        style={{ paddingTop: '36px', paddingBottom: '56px', position: 'relative' }}
      >
        <meta itemProp="name" content="Lê Trí Trung" />
        <meta itemProp="alternateName" content="Le Tri Trung" />
        <meta itemProp="birthDate" content="2005-05-26" />
        <meta itemProp="jobTitle" content="IT Business Analyst & Product Team Lead" />
        <link itemProp="url" href="https://www.letritrung.id.vn/" />
        {/* Floating Spinning SVG Stamp Sticker */}
        <div
          className="hidden lg:block"
          style={{
            position: 'absolute',
            top: '12px',
            right: '18px',
            zIndex: 4,
            transform: `translate3d(${heroParallax.x * -18}px, ${heroParallax.y * -14}px, 0)`,
            transition: 'transform 0.25s ease-out',
          }}
        >
          <SpinningStickerBadge
            text="IT BUSINESS ANALYST • SRS • "
            centerTopText="374"
            centerBottomText="SRS"
            size={108}
            fill="#F5C242"
            ink="#18181B"
          />
        </div>

        <div
          style={{
            width: '100%',
            maxWidth: '100%',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            position: 'relative',
            padding: '8px 4px',
          }}
        >
          {/* Top Row: Left Mint Pill + Handwritten "my name is" + Right Butter Pill */}
          <motion.div
            {...fadeUp(0.05)}
            style={{
              width: '100%',
              maxWidth: '820px',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '12px',
              marginBottom: '10px',
              flexWrap: 'wrap',
            }}
          >
            {/* Left Mint Pill Sticker */}
            <span
              style={{
                display: 'inline-block',
                padding: '5px 14px',
                borderRadius: '9999px',
                backgroundColor: '#A7E8BD',
                color: '#064E3B',
                border: '1.5px solid #18181B',
                boxShadow: '2px 2px 0px #18181B',
                fontFamily: 'var(--font-mono)',
                fontSize: '10.5px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                transform: 'rotate(-2.5deg)',
              }}
            >
              {isEn ? 'BRD • SRS • BPMN 2.0' : 'KHẢO SÁT & ĐẶC TẢ SRS'}
            </span>

            {/* Center Handwritten "my name is" + hand-drawn underline */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '0 auto' }}>
              <span
                style={{
                  fontFamily: 'var(--font-hand)',
                  fontSize: 'clamp(22px, 3vw, 28px)',
                  fontWeight: 700,
                  color: 'var(--color-ink)',
                  lineHeight: 1.05,
                }}
              >
                {isEn ? 'my name is' : 'xin chào, mình là'}
              </span>
              <svg width="78" height="10" viewBox="0 0 78 10" fill="none" style={{ marginTop: '2px' }}>
                <path d="M4 6 Q 39 2, 74 5" stroke="var(--color-ink)" strokeWidth="2" strokeLinecap="round" />
                <path d="M16 9 Q 42 6, 64 8" stroke="var(--color-ink)" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>

            {/* Right Butter Yellow Pill Sticker */}
            <span
              style={{
                display: 'inline-block',
                padding: '5px 14px',
                borderRadius: '9999px',
                backgroundColor: '#FDE68A',
                color: '#78350F',
                border: '1.5px solid #18181B',
                boxShadow: '2px 2px 0px #18181B',
                fontFamily: 'var(--font-mono)',
                fontSize: '10.5px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                transform: 'rotate(2deg)',
              }}
            >
              {isEn ? 'BRIDGING BIZ & TECH' : 'CẦU NỐI NGHIỆP VỤ & KỸ THUẬT'}
            </span>
          </motion.div>

          {/* Centerpiece: Coral-Bordered Pixel Nameplate Box */}
          <motion.div
            {...fadeUp(0.12)}
            style={{
              margin: '4px 0 14px',
              position: 'relative',
              transform: `translate3d(${heroParallax.x * 10}px, ${heroParallax.y * 8}px, 0)`,
              transition: 'transform 0.2s ease-out',
            }}
          >
            <div className="pixel-nameplate-box" data-cursor="Lê Trí Trung">
              <span className="pixel-nameplate-text">TRUNG LÊ</span>
            </div>
          </motion.div>

          {/* Sticky Notes & Status Strip Below Nameplate (Mustard Left + Status Center + Mint Right) */}
          <motion.div
            {...fadeUp(0.18)}
            style={{
              width: '100%',
              maxWidth: '880px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              flexWrap: 'wrap',
              marginBottom: '26px',
            }}
          >
            {/* Left Mustard Sticky Note + Arrow */}
            <ScrollParallaxFloat xRange={[0, -24]} yRange={[0, -10]} rotateRange={[-2.5, -6]}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', margin: '0 auto' }}>
                <span
                  className="sticky-note-tag"
                  style={{
                    backgroundColor: '#F5C242',
                    transform: 'rotate(-2.5deg)',
                  }}
                >
                  {isEn ? 'IT Business Analyst' : 'IT Business Analyst'}
                </span>
                <svg width="24" height="22" viewBox="0 0 24 22" fill="none" className="hidden sm:block">
                  <path d="M2 18 Q 12 12, 20 3 M20 3 L13 4 M20 3 L19 10" stroke="var(--color-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </ScrollParallaxFloat>

            {/* Center Status Indicator */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--color-ink)',
                margin: '0 auto',
                padding: '5px 14px',
                borderRadius: '999px',
                backgroundColor: 'var(--color-card-bg)',
                border: '1.5px solid var(--color-border-strong)',
                boxShadow: '2px 2px 0px #18181B',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '9999px',
                  backgroundColor: '#2563EB',
                  display: 'inline-block',
                  boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.2)',
                }}
              />
              <span>
                {isEn
                  ? 'OPEN TO BUSINESS ANALYST & PRODUCT ROLES'
                  : 'SẴN SÀNG CHO VỊ TRÍ BUSINESS ANALYST (IT BA / PRODUCT)'}
              </span>
            </div>

            {/* Right Mint Sticky Note + Arrow */}
            <ScrollParallaxFloat xRange={[0, 24]} yRange={[0, -10]} rotateRange={[2.2, 6]}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', margin: '0 auto' }}>
                <svg width="24" height="22" viewBox="0 0 24 22" fill="none" className="hidden sm:block">
                  <path d="M22 18 Q 12 12, 4 3 M4 3 L11 4 M4 3 L5 10" stroke="var(--color-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span
                  className="sticky-note-tag"
                  style={{
                    backgroundColor: '#A7E8BD',
                    transform: 'rotate(2.2deg)',
                  }}
                >
                  {isEn ? 'HCMC & Da Nang' : 'TP.HCM & Đà Nẵng'}
                </span>
              </div>
            </ScrollParallaxFloat>
          </motion.div>

          {/* Headline Row Flanked by Two Circular Portrait Photo Stickers */}
          <motion.div
            {...fadeUp(0.24)}
            style={{
              width: '100%',
              maxWidth: '1080px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              marginBottom: '26px',
            }}
          >
            {/* Left Floating Circular Photo Sticker */}
            <ScrollParallaxFloat xRange={[0, -32]} yRange={[0, -24]} rotateRange={[-4, -14]} className="hidden md:block">
              <motion.div
                whileHover={{ scale: 1.1, rotate: -6 }}
                data-cursor={isEn ? 'Tech Lead' : 'Chân dung'}
                style={{
                  width: '78px',
                  height: '78px',
                  borderRadius: '9999px',
                  border: '3px solid #EA580C',
                  boxShadow: '4px 4px 0px #18181B',
                  overflow: 'hidden',
                  flexShrink: 0,
                  backgroundColor: '#FFFFFF',
                  transform: `rotate(-4deg) translate3d(${heroParallax.x * -16}px, ${-10 + heroParallax.y * -12}px, 0)`,
                  transition: 'transform 0.22s ease-out',
                }}
              >
                <img
                  src={NewAvatar}
                  alt="Lê Trí Trung"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </motion.div>
            </ScrollParallaxFloat>

            {/* Bold 2-Line Geometric Value Statement with Inline Target & Flower Badges */}
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(28px, 4.6vw, 52px)',
                fontWeight: 800,
                lineHeight: 1.14,
                letterSpacing: '-0.03em',
                color: 'var(--color-ink)',
                margin: '0 auto',
                maxWidth: '720px',
              }}
            >
              {isEn ? (
                <>
                  Turning business problems{' '}
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '38px',
                      height: '38px',
                      borderRadius: '9999px',
                      backgroundColor: '#18A96B',
                      color: '#FFFFFF',
                      border: '2px solid #18181B',
                      verticalAlign: 'middle',
                      fontSize: '20px',
                      margin: '0 4px',
                      boxShadow: '2px 2px 0px #18181B',
                    }}
                  >
                    ◎
                  </span>
                  <br />
                  into clear specs & real systems.{' '}
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#EC4899',
                      verticalAlign: 'middle',
                      fontSize: '36px',
                      lineHeight: 1,
                    }}
                  >
                    ✿
                  </span>
                </>
              ) : (
                <>
                  Chuyển hóa bài toán nghiệp vụ{' '}
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '38px',
                      height: '38px',
                      borderRadius: '9999px',
                      backgroundColor: '#18A96B',
                      color: '#FFFFFF',
                      border: '2px solid #18181B',
                      verticalAlign: 'middle',
                      fontSize: '20px',
                      margin: '0 4px',
                      boxShadow: '2px 2px 0px #18181B',
                    }}
                  >
                    ◎
                  </span>
                  <br />
                  thành đặc tả rõ & sản phẩm thật.{' '}
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#EC4899',
                      verticalAlign: 'middle',
                      fontSize: '36px',
                      lineHeight: 1,
                    }}
                  >
                    ✿
                  </span>
                </>
              )}
            </h1>

            {/* Right Floating Circular Photo Sticker */}
            <ScrollParallaxFloat xRange={[0, 32]} yRange={[0, 24]} rotateRange={[5, 14]} className="hidden md:block">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 6 }}
                data-cursor={isEn ? 'TAR UMT Malaysia' : 'Trao đổi Quốc tế'}
                style={{
                  width: '78px',
                  height: '78px',
                  borderRadius: '9999px',
                  border: '3px solid #EA580C',
                  boxShadow: '4px 4px 0px #18181B',
                  overflow: 'hidden',
                  flexShrink: 0,
                  backgroundColor: '#FFFFFF',
                  transform: `rotate(5deg) translate3d(${heroParallax.x * 16}px, ${8 + heroParallax.y * 12}px, 0)`,
                  transition: 'transform 0.22s ease-out',
                }}
              >
                <img
                  src={MALAYSIA_PHOTO}
                  alt="Lê Trí Trung Activity"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </motion.div>
            </ScrollParallaxFloat>
          </motion.div>

          {/* Primary 3D Tactile Button Row (Magnetic Pull + Rounded Pill Geometry) */}
          <motion.div
            {...fadeUp(0.3)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '28px',
            }}
          >
            <MagneticWrap>
              <Link
                to="/resume"
                className="btn-robin-dark"
                data-cursor={isEn ? 'CV & BA Drive' : 'CV & Kho SRS'}
              >
                <span className="plus-box">★</span>
                <span>{isEn ? 'BA DOSSIER & CV' : 'HỒ SƠ BA & KHO SRS'}</span>
              </Link>
            </MagneticWrap>

            <MagneticWrap>
              <Link
                to="/contact"
                data-cursor={isEn ? "Let's Talk" : 'Kết nối ngay'}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 18px',
                  backgroundColor: '#F5C242',
                  color: '#18181B',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  borderRadius: '999px',
                  border: '1.5px solid #18181B',
                  boxShadow: '0 3px 0 #18181B',
                  textDecoration: 'none',
                }}
              >
                <FaRocket size={12} />
                <span>{isEn ? 'CONTACT FOR BA ROLES' : 'LIÊN HỆ TUYỂN DỤNG BA'}</span>
              </Link>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href={personalInfo.cv}
                download="CV_LeTriTrung_BusinessAnalyst.pdf"
                data-cursor="PDF CV"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '9px 18px',
                  backgroundColor: 'var(--color-card-bg)',
                  color: 'var(--color-ink)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  borderRadius: '999px',
                  border: '1.5px solid var(--color-border-strong)',
                  boxShadow: '0 3px 0 #18181B',
                  textDecoration: 'none',
                }}
              >
                <FaDownload size={11} />
                <span>{t('home.downloadCV')}</span>
              </a>
            </MagneticWrap>
          </motion.div>

          {/* Quick Audience Perforated Ticket Stubs (BA Recruiter-First) */}
          <div
            style={{
              width: '100%',
              maxWidth: '100%',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '18px',
              textAlign: 'left',
            }}
          >
            {[
              {
                to: '/resume',
                tag: isEn ? 'FOR RECRUITERS & HR' : 'NHÀ TUYỂN DỤNG & HR',
                title: isEn ? 'IT BA CV · 374 FRs & Google Drive SRS' : 'CV IT BA · Kho SRS 374 FRs & BPMN',
                bg: '#A7E8BD',
                accent: '#18A96B',
                fly: 'fan-left',
                icon: <FaUserCheck size={13} />,
              },
              {
                to: '/projects/26',
                tag: isEn ? 'FLAGSHIP BA CASE STUDY' : 'CASE STUDY BA THỰC TẾ',
                title: isEn ? 'Biensovip: 57 UCs, 86 VP UML & 2,980 TCs' : 'Biensovip: 61 FRs, 86 VP UML & 2.980 TCs',
                bg: '#FDE68A',
                accent: '#F5C242',
                fly: 'scale-pop',
                icon: <FaStore size={13} />,
              },
              {
                to: '/projects/14',
                tag: isEn ? 'ENTERPRISE SRS & UAT' : 'ĐẶC TẢ SRS & UAT SAAS',
                title: isEn ? 'BrandHub: 141 FRs, 150+ UML & 2,512 UAT' : 'BrandHub: 141 FRs, 150+ UML & 2.512 UAT',
                bg: '#DBEAFE',
                accent: '#2563EB',
                fly: 'fan-right',
                icon: <FaLaptopCode size={13} />,
              },
            ].map((item, idx) => (
              <ScrollFlyIn key={idx} direction={item.fly} distance={58} delay={0.18 + idx * 0.08}>
                <Tilt3DCard maxTilt={5}>
                  <Link
                    to={item.to}
                    className="card-ticket-cutout"
                    data-cursor={isEn ? 'Open ↗' : 'Mở xem ↗'}
                    style={{
                      '--ticket-bg': 'var(--color-card-bg)',
                      '--ticket-accent': item.bg,
                      '--ticket-notch-top': '52%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      padding: '15px 22px',
                      textDecoration: 'none',
                      color: 'var(--color-ink)',
                    }}
                  >
                    <div>
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '3px 10px',
                        borderRadius: '999px',
                        backgroundColor: item.bg,
                        color: '#18181B',
                        border: '1.5px solid #18181B',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9.5px',
                        fontWeight: 800,
                        marginBottom: '6px',
                      }}>
                        {item.icon} {item.tag}
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--color-ink)' }}>
                        {item.title}
                      </div>
                    </div>
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '999px',
                        backgroundColor: '#18181B',
                        color: '#FAF8F3',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <FaArrowRight size={11} />
                    </span>
                  </Link>
                </Tilt3DCard>
              </ScrollFlyIn>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          2. HAND-DRAWN ARC DIVIDER + "WHAT'S UP / ABOUT ME" ARCH FRAMES
         ============================================================ */}
      <section style={{ paddingTop: '8px', paddingBottom: '68px', position: 'relative' }}>
        {/* Hand-sketched SVG Arc across the ruled notebook */}
        <div style={{ position: 'relative', marginBottom: '28px' }}>
          <svg
            viewBox="0 0 1200 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', height: '36px', display: 'block', overflow: 'visible' }}
          >
            <path
              d="M10 36 Q 600 -10, 1190 30"
              stroke="var(--color-border-strong)"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.45"
            />
          </svg>
          <span
            style={{
              fontFamily: 'var(--font-hand)',
              fontSize: '22px',
              fontWeight: 700,
              color: 'var(--color-ink-soft)',
              display: 'inline-block',
              transform: 'rotate(-4deg)',
              marginLeft: '8%',
              marginTop: '-6px',
            }}
          >
            {isEn ? 'about me!' : 'về mình!'}
          </span>
        </div>

        {/* Centered Boxed "what's up" Header */}
        <ScrollFlyIn direction="scale-pop" distance={42}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span className="notebook-boxed-label" style={{ boxShadow: '3px 3px 0px #F5C242' }}>
              ✦ {isEn ? "what's up" : 'câu chuyện của mình'}
            </span>
          </div>
        </ScrollFlyIn>

        {/* 3-Column Scrapbook Spread: Left Arch Dome Slideshow + Center Die-Cut Dossier + Right Arch Dome Slideshow */}
        <div
          className="grid-3col"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(220px, 265px) minmax(320px, 1fr) minmax(220px, 265px)',
            gap: '28px',
            alignItems: 'center',
            width: '100%',
            maxWidth: '100%',
            margin: '0 auto 30px',
          }}
        >
          {/* Left Sculpted Arch Dome Frame flying out from Left with Scroll Parallax */}
          <ScrollFlyIn direction="fan-left" distance={88}>
            <ScrollParallaxFloat yRange={[22, -22]} rotateRange={[-4, 1.5]}>
              <Tilt3DCard maxTilt={6}>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div
                    className="arch-photo-frame"
                    style={{
                      width: '245px',
                      transform: 'rotate(-2deg)',
                    }}
                  >
                    <div className="washi-tape-tl" />
                    <div className="washi-tape-tr" />
                    <div className="arch-photo-inner" style={{ aspectRatio: '4/4.6' }}>
                      <KenBurnsSlides
                        images={[NewAvatar, HACKATHON_PHOTO, MC_STAGE_PHOTO]}
                        alt="Lê Trí Trung Real Moments"
                        aspectRatio="4/4.6"
                        borderRadius="999px 999px 18px 18px"
                        intervalMs={3600}
                        cursorLabel={isEn ? 'Real Photo' : 'Ảnh thật'}
                      />
                    </div>
                    <div className="polaroid-caption">2026 • Đà Nẵng & Hackathon</div>
                  </div>
                </div>
              </Tilt3DCard>
            </ScrollParallaxFloat>
          </ScrollFlyIn>

          {/* Center Sculpted Perforated Ticket Dossier Card + Stamp Tags */}
          <ScrollFlyIn direction="scale-pop" distance={54} delay={0.08}>
            <div
              className="card-ticket-cutout"
              style={{
                '--ticket-bg': 'var(--color-card-bg)',
                '--ticket-accent': '#F5C242',
                '--ticket-notch-top': '62%',
                textAlign: 'center',
                padding: '28px 26px 24px',
              }}
            >
              <span
                className="washi-tape"
                style={{
                  top: '-10px',
                  left: '50%',
                  transform: 'translateX(-50%) rotate(-1.5deg)',
                  backgroundColor: '#A7E8BD',
                }}
              />
              <p
                style={{
                  fontFamily: 'var(--font-hand)',
                  fontSize: 'clamp(22px, 2.4vw, 26px)',
                  fontWeight: 600,
                  lineHeight: 1.48,
                  color: 'var(--color-ink)',
                  margin: '0 0 18px 0',
                }}
              >
                {isEn ? (
                  <>
                    I'm an IT Business Analyst with a Software Engineering degree (FPT University, GPA 3.4/4.0). ✨ I interview stakeholders, model BPMN 2.0 & 4-state FSM workflows, author atomic BRD/SRS specs, query SQL databases, and lead UAT so dev teams ship the right product on time.
                  </>
                ) : (
                  <>
                    Mình là IT Business Analyst xuất thân từ chuyên ngành Kỹ thuật Phần mềm (ĐH FPT, GPA 3.4/4.0). ✨ Mình trực tiếp khảo sát stakeholder, vẽ luồng BPMN 2.0 & 4-state FSM, viết đặc tả BRD/SRS nguyên tử, truy vấn SQL và chủ trì UAT để đội ngũ phát triển bàn giao đúng sản phẩm khách hàng cần.
                  </>
                )}
              </p>

              <div className="ticket-tear-divider" />

              {/* Perforated Postage-Stamp / Pill Skill Badges */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '12px',
                  marginTop: '14px',
                }}
              >
                {STAMP_SKILLS.map((st, idx) => (
                  <div
                    key={idx}
                    className="postage-stamp-tag"
                    style={{
                      backgroundColor: st.bg,
                      color: st.color,
                    }}
                  >
                    <span className="postage-stamp-label">
                      {isEn ? st.labelEn : st.labelVi}
                    </span>
                    <span className="postage-stamp-stub" aria-hidden="true">
                      {st.icon}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollFlyIn>

          {/* Right Sculpted Arch Dome Frame flying out from Right with Scroll Parallax */}
          <ScrollFlyIn direction="fan-right" distance={88} delay={0.14}>
            <ScrollParallaxFloat yRange={[-18, 24]} rotateRange={[4, -1.5]}>
              <Tilt3DCard maxTilt={6}>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <div
                    className="arch-photo-frame"
                    style={{
                      width: '245px',
                      transform: 'rotate(2deg)',
                    }}
                  >
                    <div className="washi-tape-tl" />
                    <div className="washi-tape-tr" />
                    <div className="arch-photo-inner" style={{ aspectRatio: '4/4.6' }}>
                      <KenBurnsSlides
                        images={[FPT_PHOTO, MALAYSIA_PHOTO, "/docs/images/biensovip_home_real.png"]}
                        alt="FPT University & Global Exchange"
                        aspectRatio="4/4.6"
                        borderRadius="999px 999px 18px 18px"
                        intervalMs={4100}
                        cursorLabel={isEn ? 'Next Memory' : 'Đổi ảnh'}
                      />
                    </div>
                    <div className="polaroid-caption">
                      {isEn ? 'FPT Uni & Malaysia Exchange' : 'FPT Uni & Giao lưu Malaysia'}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </ScrollParallaxFloat>
          </ScrollFlyIn>
        </div>

        {/* Asymmetric Rounded Pill Callout Bar (giaimamanhai .decode-callout inspired) */}
        <ScrollFlyIn direction="right" distance={64}>
          <div style={{ width: '100%', maxWidth: '100%', margin: '0 auto' }}>
            <div className="pill-callout-right">
              <span style={{ fontSize: '14px', fontWeight: 600, lineHeight: 1.5 }}>
                {isEn
                  ? '💡 Every case study includes verified Karl Wiegers SRS documents, BPMN/UML/FSM models, SQL schemas, and UAT test suites.'
                  : '💡 Mỗi dự án đều đi kèm hồ sơ đặc tả SRS chuẩn Karl Wiegers, sơ đồ quy trình BPMN/UML/FSM, thiết kế CSDL SQL và bộ kịch bản kiểm thử UAT.'}
              </span>
            </div>
          </div>
        </ScrollFlyIn>
      </section>

      {/* ============================================================
          2B. SCROLL-SCRUBBED HORIZONTAL PRODUCTION FILMSTRIP
          (Glides horizontally left/right as the user scrolls vertically down!)
         ============================================================ */}
      <section style={{ paddingBottom: '68px' }}>
        <ScrollFlyIn direction="left" distance={56}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '22px',
            }}
          >
            <div>
              <span className="notebook-boxed-label" style={{ marginBottom: '10px', boxShadow: '2px 2px 0px #A7E8BD' }}>
                🎞 {isEn ? 'SCROLL-DRIVEN BA CASE REEL' : 'CUỘN PHIM CASE STUDY NGHIỆP VỤ BA'}
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(24px, 3.3vw, 36px)',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: 'var(--color-ink)',
                  margin: '6px 0 0 0',
                  letterSpacing: '-0.02em',
                }}
              >
                {isEn
                  ? 'Scroll Down to Glide Across 6 Business Analysis Case Studies'
                  : 'Lướt Xuống Để Xem Nhanh 6 Hồ Sơ Phân Tích Nghiệp Vụ Thực Chiến'}
              </h2>
            </div>
            <span className="badge-keycap-3d" style={{ '--keycap-bg': '#F5C242' }}>
              ⇄ {isEn ? 'LINKED TO MOUSE SCROLL' : 'CHUYỂN ĐỘNG NGANG THEO CUỘN CHUỘT'}
            </span>
          </div>
        </ScrollFlyIn>

        <ScrollHorizontalLane
          fromX="2%"
          toX="-30%"
          style={{ padding: '12px 4px 20px' }}
          trackStyle={{
            display: 'flex',
            gap: '22px',
            width: 'max-content',
          }}
        >
          {HORIZONTAL_FILMSTRIP_ITEMS.map((reel, idx) => (
            <Link
              key={reel.code}
              to={reel.to}
              className="filmstrip-showcase-card"
              data-cursor={isEn ? 'Inspect Reel ↗' : 'Xem dự án ↗'}
              style={{
                '--film-accent': reel.accent,
                textDecoration: 'none',
                color: '#18181B',
              }}
            >
              {/* Top Filmstrip Sprocket Header */}
              <div className="filmstrip-sprocket-bar">
                <span>{reel.code}</span>
                <div className="filmstrip-sprocket-holes" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <span style={{ color: reel.accent }}>● LIVE</span>
              </div>

              {/* Screenshot Preview */}
              <div
                style={{
                  position: 'relative',
                  aspectRatio: '16/9.5',
                  overflow: 'hidden',
                  borderBottom: '2px solid #18181B',
                  backgroundColor: '#18181B',
                }}
              >
                <img
                  src={reel.img}
                  alt={isEn ? reel.titleEn : reel.titleVi}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    backgroundColor: reel.accent,
                    color: '#18181B',
                    border: '1.5px solid #18181B',
                    boxShadow: '2px 2px 0px #18181B',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    fontWeight: 800,
                  }}
                >
                  {reel.badge}
                </span>
              </div>

              {/* Card Body */}
              <div style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '17px',
                      fontWeight: 800,
                      color: '#18181B',
                      margin: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {isEn ? reel.titleEn : reel.titleVi}
                  </h3>
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '8px',
                      backgroundColor: '#18181B',
                      color: '#FAF8F3',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: '13px',
                    lineHeight: 1.5,
                    color: '#3F3F46',
                    margin: 0,
                  }}
                >
                  {isEn ? reel.descEn : reel.descVi}
                </p>
              </div>
            </Link>
          ))}
        </ScrollHorizontalLane>
      </section>

      {/* ============================================================
          3. STACKED MANILLA FILE-FOLDER PROJECTS SHOWCASE (ROUNDED 28PX)
         ============================================================ */}
      <section style={{ paddingBottom: '68px' }}>
        <div style={{ width: '100%', maxWidth: '100%', margin: '0 auto' }}>
          {/* Folder Top Tabs Row (• PROJECT 01 | • PROJECT 02 | • PROJECT 03 | • PROJECT 04) */}
          <ScrollFlyIn direction="left" distance={64}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: '4px',
                flexWrap: 'wrap',
                paddingLeft: '4px',
              }}
            >
              {FLAGSHIP_FOLDERS.map((folder, idx) => {
                const isSelected = idx === activeFolderIndex;
                return (
                  <button
                    key={folder.num}
                    onClick={() => setActiveFolderIndex(idx)}
                    className="folder-tab-trigger"
                    data-cursor={`Project ${folder.num}`}
                    style={{
                      backgroundColor: isSelected ? '#2563EB' : '#18181B',
                      color: '#FFFFFF',
                      height: isSelected ? '42px' : '38px',
                      zIndex: isSelected ? 5 : 2,
                    }}
                  >
                    <span style={{ opacity: 0.8 }}>•</span>
                    <span>PROJECT {folder.num}</span>
                  </button>
                );
              })}
            </div>
          </ScrollFlyIn>

          {/* Primary Dark Charcoal Folder Body */}
          <ScrollFlyIn direction="left" distance={74} delay={0.05}>
            <motion.div
              key={activeFolder.id}
              initial={{ opacity: 0.9, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              style={{
                backgroundColor: '#18181B',
                color: '#FFFFFF',
                borderRadius: '0 28px 28px 28px',
                border: '2px solid #18181B',
                padding: 'clamp(28px, 4vw, 48px) clamp(20px, 4vw, 44px) clamp(56px, 6vw, 76px)',
                position: 'relative',
                zIndex: 3,
                boxShadow: '8px 8px 0px #2563EB, 0 14px 36px rgba(0, 0, 0, 0.24)',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                  gap: '32px',
                  alignItems: 'center',
                }}
              >
                {/* Left Column: Date, Title, Description, KPIs, View Project Link */}
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      color: '#D4D4D8',
                      marginBottom: '12px',
                    }}
                  >
                    • {activeFolder.date}
                  </div>

                  <h2
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 'clamp(30px, 4.2vw, 46px)',
                      fontWeight: 800,
                      color: '#FFFFFF',
                      margin: '0 0 12px 0',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {activeFolder.title}
                  </h2>

                  <p
                    style={{
                      fontSize: '15px',
                      lineHeight: 1.6,
                      color: '#A1A1AA',
                      margin: '0 0 20px 0',
                      maxWidth: '580px',
                    }}
                  >
                    {isEn ? activeFolder.subtitleEn : activeFolder.subtitleVi}
                  </p>

                  {/* Mini Metric Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                    {activeFolder.metrics.map((m, i) => (
                      <span
                        key={i}
                        style={{
                          padding: '4px 12px',
                          borderRadius: '999px',
                          backgroundColor: 'rgba(255,255,255,0.1)',
                          border: '1px solid rgba(255,255,255,0.22)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          fontWeight: 600,
                          color: '#F5C242',
                        }}
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
                    <Link
                      to={`/projects/${activeFolder.id}`}
                      data-cursor={isEn ? 'Case Study' : 'Xem hồ sơ'}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#FFFFFF',
                        textDecoration: 'none',
                        paddingBottom: '4px',
                        borderBottom: '2px solid #FFFFFF',
                      }}
                    >
                      <span>{isEn ? 'VIEW PROJECT' : 'XEM CHI TIẾT DỰ ÁN'}</span>
                      <span>↗</span>
                    </Link>

                    {activeFolder.liveUrl && (
                      <a
                        href={activeFolder.liveUrl}
                        target={activeFolder.liveUrl.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        data-cursor="Live Production"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11.5px',
                          fontWeight: 700,
                          color: '#F5C242',
                          textDecoration: 'none',
                        }}
                      >
                        <span>{isEn ? 'LIVE DEMO' : 'TRẢI NGHIỆM THẬT'}</span>
                        <FaExternalLinkAlt size={10} />
                      </a>
                    )}

                    <Link
                      to="/projects"
                      data-cursor={isEn ? 'All 5 BA Flagships' : 'Cả 5 Case Study BA'}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 16px',
                        borderRadius: '999px',
                        backgroundColor: '#F5C242',
                        color: '#18181B',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: 800,
                        textDecoration: 'none',
                      }}
                    >
                      <span>{isEn ? 'VIEW ALL 5 BA FLAGSHIPS →' : 'XEM CẢ 5 CASE STUDY BA CHỦ LỰC →'}</span>
                    </Link>
                  </div>
                </div>

                {/* Right Column: Multi-Image Ken-Burns Slideshow of Real Production Screenshots */}
                <div style={{ position: 'relative', padding: '6px' }}>
                  <div
                    style={{
                      backgroundColor: '#1F2937',
                      border: '3px solid #FFFFFF',
                      borderRadius: '20px',
                      overflow: 'hidden',
                      position: 'relative',
                      boxShadow: '0 14px 30px rgba(0, 0, 0, 0.45)',
                    }}
                  >
                    <div className="washi-tape-grey-tl" />
                    <div className="washi-tape-grey-tr" />
                    <KenBurnsSlides
                      images={activeFolder.slides || [activeFolder.shot1, activeFolder.shot2]}
                      alt={activeFolder.title}
                      aspectRatio="16/10"
                      borderRadius="17px"
                      intervalMs={3500}
                      cursorLabel={isEn ? 'Next Screen' : 'Xem màn hình'}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </ScrollFlyIn>
        </div>
      </section>

      {/* ============================================================
          4. CROSSED DUAL-DIRECTION KINETIC TECH RIBBONS (SCROLL + MARQUEE)
         ============================================================ */}
      <div className="kinetic-ribbons-stage" style={{ marginBottom: '68px' }}>
        {/* Ribbon 1: Charcoal Band Tilted -1.1deg */}
        <div className="kinetic-ribbon-band is-primary" style={{ borderRadius: '14px' }}>
          <div
            className="marquee-track"
            style={{
              display: 'flex',
              gap: '32px',
              width: 'max-content',
              whiteSpace: 'nowrap',
              animation: 'marqueeContinuous 24s linear infinite',
            }}
          >
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, i) => (
              <span
                key={i}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                }}
              >
                <span style={{ color: '#F5C242' }}>★</span>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Ribbon 2: Mustard Yellow Band Tilted +1.1deg Moving in Opposite Scroll Lane */}
        <ScrollHorizontalLane
          fromX="-16%"
          toX="4%"
          className="kinetic-ribbon-band is-secondary"
          style={{ borderRadius: '14px' }}
          trackStyle={{
            display: 'flex',
            gap: '28px',
            width: 'max-content',
            whiteSpace: 'nowrap',
          }}
        >
          {[...TECH_MARQUEE_REVERSE, ...TECH_MARQUEE_REVERSE].map((item, i) => (
            <span
              key={i}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                fontWeight: 800,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#18181B',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '7px',
                  height: '7px',
                  borderRadius: '999px',
                  backgroundColor: '#18181B',
                }}
              />
              {item}
            </span>
          ))}
        </ScrollHorizontalLane>
      </div>

      {/* ============================================================
          4B. INTERACTIVE DECODE PORTAL + 4 PILLARS ACCORDION + REAL MOMENTS
          (Modeled after giaimamanhai.vercel.app interactive motion & rounded geometry)
         ============================================================ */}
      <InteractiveDecodeShowcase isEn={isEn} />

      {/* ============================================================
          5. VERIFIED NUMBERS — DIE-CUT PERFORATED TICKET COUNTER CARDS
         ============================================================ */}
      <section style={{ paddingBottom: '68px' }}>
        <ScrollFlyIn direction="left" distance={56}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px', flexWrap: 'wrap', gap: '8px' }}>
            <span className="notebook-boxed-label" style={{ boxShadow: '2px 2px 0px #F5C242' }}>
              ★ {t('home.statsByNumbers')}
            </span>
            <span style={{ fontFamily: 'var(--font-hand)', fontSize: '20px', fontWeight: 700, color: 'var(--color-ink-soft)' }}>
              {isEn ? 'click any ticket to inspect proof ↗' : 'bấm vào từng vé để xem minh chứng ↗'}
            </span>
          </div>
        </ScrollFlyIn>

        <div
          className="stats-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}
        >
          {[
            { value: 5,   suffix: '', labelKey: 'home.stats.0.label', link: '/projects', hintVi: 'Xem 5 Case Study', hintEn: 'View 5 Case Studies', bg: '#FEF3C7', accent: '#F5C242', text: '#18181B', serial: 'PROOF // 01', fly: 'fan-left' },
            { value: 12,  suffix: '', labelKey: 'home.stats.1.label', link: '/achievements#certificates', hintVi: 'Xem 12 Chứng Chỉ', hintEn: 'View 12 Credentials', bg: '#ECFDF5', accent: '#A7E8BD', text: '#18181B', serial: 'PROOF // 02', fly: 'left' },
            { value: 5,   suffix: '', labelKey: 'home.stats.2.label', link: '/achievements#prizes', hintVi: 'Xem 5 Giải Thưởng', hintEn: 'View 5 Honors', bg: '#FDF2F8', accent: '#FCE7F3', text: '#18181B', serial: 'PROOF // 03', fly: 'right' },
            { value: 374, suffix: '', labelKey: 'home.stats.3.label', link: '/blog/technical-ba-karl-wiegers-zero-manage-rule-visual-paradigm-automation', hintVi: 'Xem Hồ Sơ BA', hintEn: 'View BA SRS', bg: '#EFF6FF', accent: '#DBEAFE', text: '#18181B', serial: 'PROOF // 04', fly: 'fan-right' },
          ].map((stat, i) => {
            const handleStatClick = (e) => {
              if (stat.isScroll) {
                e.preventDefault();
                document.getElementById('skills-section')?.scrollIntoView({ behavior: 'smooth' });
              }
            };
            return (
              <ScrollFlyIn key={i} direction={stat.fly} distance={64} delay={i * 0.08}>
                <Tilt3DCard maxTilt={6}>
                  <Link
                    to={stat.link}
                    onClick={handleStatClick}
                    className="card-ticket-cutout"
                    data-cursor={isEn ? stat.hintEn : stat.hintVi}
                    style={{
                      '--ticket-bg': stat.bg,
                      '--ticket-accent': stat.accent,
                      '--ticket-notch-top': '58%',
                      display: 'block',
                      textDecoration: 'none',
                      color: stat.text,
                      padding: '20px 22px 18px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '9.5px',
                          fontWeight: 800,
                          letterSpacing: '0.08em',
                          padding: '2px 8px',
                          borderRadius: '999px',
                          backgroundColor: '#18181B',
                          color: '#FAF8F3',
                        }}
                      >
                        {stat.serial}
                      </span>
                      <span style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', fontWeight: 800, textTransform: 'uppercase' }}>
                        {isEn ? stat.hintEn : stat.hintVi} ↗
                      </span>
                    </div>

                    <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 'clamp(36px, 4.2vw, 50px)', fontWeight: 700, lineHeight: 1, marginTop: '4px' }}>
                      <CountUp to={stat.value} from={0} duration={1.8} delay={i * 0.08} suffix={stat.suffix} />
                    </div>

                    <div className="ticket-tear-divider" />

                    <div style={{ fontSize: '14px', fontWeight: 800, lineHeight: 1.35 }}>
                      {t(stat.labelKey)}
                    </div>
                  </Link>
                </Tilt3DCard>
              </ScrollFlyIn>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          6. ENGINEERING SKILLS & TECH STACK — 4 DIE-CUT CARTRIDGE MODULES
         ============================================================ */}
      <section id="skills-section" style={{ paddingBottom: '68px', scrollMarginTop: '90px' }}>
        <div
          className="block-raised-3d"
          style={{
            '--block-bg': 'var(--color-card-bg)',
            '--block-accent': '#F5C242',
            '--block-radius': '28px',
            padding: 'clamp(24px, 3.5vw, 38px)',
          }}
        >
          <ScrollFlyIn direction="left" distance={54}>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '32px' }}>
              <div>
                <span className="sticky-note-tag" style={{ backgroundColor: '#A7E8BD', transform: 'rotate(-1.5deg)', marginBottom: '8px' }}>
                  {t('home.skillsLabel')}
                </span>
                <h2 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(24px, 3.5vw, 38px)', fontWeight: 800,
                  lineHeight: 1.15, letterSpacing: '-0.02em',
                  color: 'var(--color-ink)', margin: '6px 0 0 0',
                }}>
                  <WordReveal text={t('home.skillsTitle')} />
                </h2>
              </div>
              <span className="badge-keycap-3d" style={{ '--keycap-bg': '#FEF3C7' }}>
                4 CORE ARCHITECTURE MODULES
              </span>
            </div>
          </ScrollFlyIn>

          <div
            className="skills-grid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }}
          >
            {skills.map((category, ci) => {
              const moduleAccents = ['#F5C242', '#A7E8BD', '#FCE7F3', '#DBEAFE'];
              const moduleLabels = [
                'MODULE 01 // BUSINESS ANALYSIS & DOCS',
                'MODULE 02 // SQL, DATA MODELING & API',
                'MODULE 03 // UAT, RTM & AGILE DELIVERY',
                'MODULE 04 // DOMAIN & TECH LITERACY',
              ];
              const accent = moduleAccents[ci % moduleAccents.length];
              return (
                <ScrollFlyIn
                  key={ci}
                  direction={ci % 2 === 0 ? 'left' : 'right'}
                  distance={68}
                  delay={ci * 0.08}
                >
                  <Tilt3DCard maxTilt={4}>
                    <div
                      className="card-cartridge-module"
                      style={{
                        '--module-bg': 'var(--color-canvas)',
                        '--module-accent': accent,
                        padding: '24px 24px 20px',
                      }}
                    >
                      <div className="cartridge-diecut-tab">
                        <span>●</span>
                        <span>{moduleLabels[ci % moduleLabels.length]}</span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '16px', paddingBottom: '10px', borderBottom: '1.5px dashed var(--color-hairline)' }}>
                        <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: 'var(--color-ink)', margin: 0 }}>
                          {category.category}
                        </h3>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px', fontWeight: 800, color: 'var(--color-ink-soft)' }}>
                          0{ci + 1} / 0{skills.length}
                        </span>
                      </div>

                      {category.items.map((skill, si) => (
                        <SkillBar key={si} skill={skill} />
                      ))}
                    </div>
                  </Tilt3DCard>
                </ScrollFlyIn>
              );
            })}
          </div>

          {/* Primary Top 10 Extruded 3D Keycap Tech Tags + Expand Toggle for Remaining Stack & GitHub Live */}
          <ScrollFlyIn direction="up" distance={44} delay={0.15}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '9px', marginTop: '28px', paddingTop: '22px', borderTop: '2px dashed var(--color-hairline)' }}>
              {(showMoreTech ? allSkillsData : allSkillsData.slice(0, 10)).map((tech, i) => (
                <span
                  key={i}
                  className="badge-keycap-3d"
                  style={{
                    '--keycap-bg': i % 4 === 0 ? '#FEF3C7' : i % 4 === 1 ? '#ECFDF5' : i % 4 === 2 ? '#EFF6FF' : '#FAF8F3',
                  }}
                >
                  <TechIcon tech={tech.name} size={13} />
                  {tech.name}
                </span>
              ))}

              <button
                type="button"
                onClick={() => setShowMoreTech((v) => !v)}
                className="badge-keycap-3d"
                style={{
                  '--keycap-bg': showMoreTech ? '#18181B' : '#F5C242',
                  '--keycap-ink': showMoreTech ? '#FAF8F3' : '#18181B',
                  cursor: 'pointer',
                }}
              >
                {showMoreTech
                  ? (isEn ? 'Collapse Extra Stack & GitHub ▴' : 'Thu gọn Tech Stack & GitHub ▴')
                  : (isEn ? `+${allSkillsData.length - 10} More Tools & Live GitHub ▾` : `Xem thêm +${allSkillsData.length - 10} Công nghệ & GitHub Live ▾`)}
              </button>
            </div>
          </ScrollFlyIn>

          {showMoreTech && (
            <div style={{ marginTop: '28px' }}>
              <GitHubStats />
            </div>
          )}
        </div>
      </section>

      <Testimonials />

      {/* ============================================================
          7B. COLLAPSIBLE PERSONAL KNOWLEDGE GRAPH DOSSIER (100% SEO DOM)
         ============================================================ */}
      <section aria-labelledby="entity-dossier-heading" style={{ paddingBottom: '56px' }}>
        <article
          className="block-raised-3d"
          style={{
            '--block-bg': 'var(--color-card-bg)',
            '--block-accent': '#A7E8BD',
            '--block-radius': '28px',
            padding: 'clamp(20px, 2.8vw, 32px)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ maxWidth: '720px' }}>
              <span className="notebook-boxed-label" style={{ marginBottom: '6px', boxShadow: '2px 2px 0px #F5C242' }}>
                ★ {isEn ? 'OFFICIAL IDENTITY DOSSIER' : 'HỒ SƠ ĐỊNH DANH CHÍNH THỨC'}
              </span>
              <h2
                id="entity-dossier-heading"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(19px, 2.5vw, 26px)',
                  fontWeight: 800,
                  color: 'var(--color-ink)',
                  margin: '6px 0 6px 0',
                  letterSpacing: '-0.02em',
                }}
              >
                {isEn
                  ? 'Lê Trí Trung (Le Tri Trung) — IT Business Analyst & Product Analyst Profile'
                  : 'Lê Trí Trung là ai? — Hồ Sơ IT Business Analyst, Học Vấn & Case Study Thực Tế'}
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--color-ink-soft)', margin: 0, lineHeight: 1.55 }}>
                {isEn
                  ? 'B.S. Software Engineering @ FPT University (Grad 12/2026, GPA 3.4/4.0) · IELTS 6.0 · 374 Atomic FRs SRS · 460+ VP UML · 8,872 Test Cases · SIT Singapore #1.'
                  : 'Cử nhân Kỹ thuật Phần mềm ĐH FPT (Tốt nghiệp 12/2026, GPA 3.4/4.0) · IELTS 6.0 · 374 Atomic FRs SRS · 460+ VP UML · 8.872 ca UAT · Quán quân SIT Singapore.'}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setShowIdentityDossier((v) => !v)}
                className="badge-keycap-3d"
                style={{
                  '--keycap-bg': '#F5C242',
                  cursor: 'pointer',
                }}
                aria-expanded={showIdentityDossier}
              >
                {showIdentityDossier
                  ? (isEn ? 'Hide Dossier ▴' : 'Thu gọn hồ sơ ▴')
                  : (isEn ? 'Read Full Dossier ▾' : 'Xem chi tiết hồ sơ ▾')}
              </button>

              <Link
                to="/about"
                className="badge-keycap-3d"
                style={{
                  '--keycap-bg': '#FAF8F3',
                  textDecoration: 'none',
                }}
              >
                <span>{isEn ? 'About Page →' : 'Trang Giới Thiệu →'}</span>
              </Link>
            </div>
          </div>

          {/* Mounted in DOM at all times for 100% Search Engine & AI Crawler Indexing */}
          <div
            style={{
              maxHeight: showIdentityDossier ? '1400px' : '0px',
              opacity: showIdentityDossier ? 1 : 0,
              overflow: 'hidden',
              marginTop: showIdentityDossier ? '24px' : '0px',
              transition: 'max-height 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, margin-top 0.3s ease',
            }}
          >
            <div
              className="grid-3col"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '22px',
              }}
            >
              <div
                className="card-cartridge-module"
                style={{
                  '--module-bg': 'var(--color-canvas)',
                  '--module-accent': '#F5C242',
                  padding: '20px',
                  height: '100%',
                }}
              >
                <div className="cartridge-diecut-tab">DOSSIER 01 // BIO & EDU</div>
                <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: 'var(--color-ink)', margin: '0 0 8px 0' }}>
                  {isEn ? '1. Background & Education' : '1. Tiểu Sử & Học Vấn'}
                </h3>
                <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: 'var(--color-ink-soft)', margin: 0 }}>
                  {isEn ? (
                    <>
                      <strong>Lê Trí Trung</strong> (born May 26, 2005) is an <strong>IT Business Analyst & Product Team Lead</strong> at <strong>SynapForge Solutions</strong>. Holding a B.S. in Software Engineering from <strong>FPT University</strong> (12/2026, <strong>GPA 3.4/4.0</strong>) and graduating from <strong>Phan Châu Trinh High School</strong> (<strong>GPA 9.2/10.0</strong>), he completed an internship at <strong>FPT Software</strong>, studied abroad at <strong>TAR UMT Malaysia</strong>, and holds <strong>IELTS Academic 6.0</strong>.
                    </>
                  ) : (
                    <>
                      <strong>Lê Trí Trung</strong> (sinh ngày 26/05/2005) là <strong>IT Business Analyst kiêm Trưởng nhóm Phát triển Sản phẩm</strong> tại <strong>SynapForge Solutions</strong>. Tốt nghiệp Kỹ thuật Phần mềm <strong>Đại học FPT</strong> (12/2026, <strong>GPA 3.4/4.0</strong>) và cựu học sinh <strong>THPT Phan Châu Trinh</strong> (<strong>GPA 9.2/10.0</strong>), anh từng thực tập tại <strong>FPT Software</strong>, du học chuyển tiếp tại <strong>TAR UMT Malaysia</strong> và sở hữu <strong>IELTS Academic 6.0</strong>.
                    </>
                  )}
                </p>
              </div>

              <div
                className="card-cartridge-module"
                style={{
                  '--module-bg': 'var(--color-canvas)',
                  '--module-accent': '#A7E8BD',
                  padding: '20px',
                  height: '100%',
                }}
              >
                <div className="cartridge-diecut-tab">DOSSIER 02 // BA & SQL</div>
                <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: 'var(--color-ink)', margin: '0 0 8px 0' }}>
                  {isEn ? '2. Core Business Analysis & Data Skills' : '2. Năng Lực Phân Tích Nghiệp Vụ & Dữ Liệu'}
                </h3>
                <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: 'var(--color-ink-soft)', margin: 0 }}>
                  {isEn ? (
                    <>
                      Specializing in As-Is / To-Be gap analysis and requirements engineering, <strong>Lê Trí Trung</strong> has authored <strong>374 Atomic Functional Requirements</strong> (Karl Wiegers 3rd Ed.), <strong>BPMN 2.0</strong> workflows, <strong>460+ Visual Paradigm UML/ERD diagrams</strong>, and <strong>4-state FSMs</strong>, backed by strong <strong>SQL</strong> (97 PostgreSQL tables), <strong>Figma</strong> wireframing, and <strong>Postman API</strong> analysis.
                    </>
                  ) : (
                    <>
                      Chuyên sâu khảo sát As-Is / To-Be và đặc tả yêu cầu phần mềm, <strong>Lê Trí Trung</strong> đã biên soạn <strong>374 Atomic Functional Requirements</strong> chuẩn Karl Wiegers, mô hình hóa <strong>BPMN 2.0</strong>, <strong>460+ sơ đồ Visual Paradigm UML/ERD</strong> và <strong>máy trạng thái 4-state FSM</strong>, kết hợp thành thạo <strong>SQL</strong> (97 bảng PostgreSQL), <strong>Figma</strong> wireframe và kiểm thử <strong>Postman API</strong>.
                    </>
                  )}
                </p>
              </div>

              <div
                className="card-cartridge-module"
                style={{
                  '--module-bg': 'var(--color-canvas)',
                  '--module-accent': '#DBEAFE',
                  padding: '20px',
                  height: '100%',
                }}
              >
                <div className="cartridge-diecut-tab">DOSSIER 03 // CASE STUDIES</div>
                <h3 style={{ fontSize: '15.5px', fontWeight: 800, color: 'var(--color-ink)', margin: '0 0 8px 0' }}>
                  {isEn ? '3. Flagship BA Deliveries & Honors' : '3. Dự Án BA Tiêu Biểu & Giải Thưởng'}
                </h3>
                <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: 'var(--color-ink-soft)', margin: 0 }}>
                  {isEn ? (
                    <>
                      Key BA deliverables include <strong>Biensovip.com</strong> (61 FRs, 86 VP UMLs, 2,980 TCs), <strong>BrandHub</strong> (141 FRs, 150+ VP UMLs, 2,512 UAT TCs), <strong>The MC Hub</strong> (116 FRs, 143 VP UMLs, 2,088 TCs), and <strong>Job Finder</strong> (56 FRs, 81 VP UMLs, 1,292 TCs). Academic honors include <strong>1st Place at SIT Singapore Hackathon 2026</strong> and <strong>ICTA 2026 Co-Author</strong>.
                    </>
                  ) : (
                    <>
                      Các sản phẩm BA chủ lực gồm <strong>Biensovip.com</strong> (61 FRs, 86 VP UML, 2.980 TCs), <strong>BrandHub</strong> (141 FRs, 150+ VP UML, 2.512 UAT), <strong>The MC Hub</strong> (116 FRs, 143 VP UML, 2.088 TCs) và <strong>Job Finder</strong> (56 FRs, 81 VP UML, 1.292 TCs). Thành tích nổi bật: <strong>Quán quân Hackathon CV 2026 tại SIT Singapore</strong> và <strong>Đồng tác giả ICTA 2026</strong>.
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* ============================================================
          8. BOTTOM CONTACT CTA — CHARCOAL ROUNDED FOLDER BLOCK
         ============================================================ */}
      <section style={{ paddingBottom: '48px' }}>
        <ScrollFlyIn direction="flip-up" distance={64}>
          <div
            className="cta-navy"
            style={{
              backgroundColor: '#18181B',
              border: '2px solid #18181B',
              borderRadius: '28px',
              padding: '44px 40px',
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between',
              gap: '28px', flexWrap: 'wrap',
              boxShadow: '8px 8px 0px #F5C242',
            }}
          >
            <div>
              <span
                className="sticky-note-tag"
                style={{
                  backgroundColor: '#F5C242',
                  transform: 'rotate(-1.5deg)',
                  marginBottom: '12px',
                }}
              >
                ★ {t('home.ctaLabel')}
              </span>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(22px, 3.4vw, 38px)', fontWeight: 800,
                lineHeight: 1.15, letterSpacing: '-0.02em',
                color: '#FFFFFF', margin: '8px 0 0 0',
              }}>
                {t('home.ctaTitle')}
              </h2>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <MagneticWrap>
                <Link
                  to="/contact"
                  data-cursor={isEn ? 'Contact Now' : 'Liên hệ ngay'}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    padding: '12px 24px', borderRadius: '999px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px', fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#18181B', backgroundColor: '#F5C242',
                    border: '1.5px solid #18181B',
                    boxShadow: '3px 3px 0px #FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  {t('home.getInTouch')} <FaArrowRight size={12} />
                </Link>
              </MagneticWrap>

              <MagneticWrap>
                <Link
                  to="/resume"
                  data-cursor={isEn ? 'BA CV & SRS' : 'CV & Kho SRS'}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    padding: '12px 22px', borderRadius: '999px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px', fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#FFFFFF',
                    backgroundColor: '#2563EB',
                    border: '1.5px solid #FFFFFF',
                    textDecoration: 'none',
                  }}
                >
                  <FaRocket size={12} />
                  <span>{isEn ? "View BA CV & SRS Drive" : "Xem CV BA & Kho Tài Liệu SRS"}</span>
                </Link>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href={personalInfo.contact?.github || 'https://github.com/trung2605'}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GitHub"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    padding: '12px 20px', borderRadius: '999px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '12px', fontWeight: 700,
                    color: '#FFFFFF',
                    backgroundColor: 'transparent',
                    border: '1.5px solid rgba(255,255,255,0.35)',
                    textDecoration: 'none',
                  }}
                >
                  <FaGithub size={14} /> GITHUB
                </a>
              </MagneticWrap>
            </div>
          </div>
        </ScrollFlyIn>
      </section>
    </div>
  );
};

export default Home;
