import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslatedData } from "../../hooks/useTranslatedData";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Markdown from "react-markdown";
import ImageSlider from "./ImageSlider";
import NewAvatar from "../../assets/information/image.png";
import { WordReveal, KenBurnsSlides } from "../../animations/InteractiveEffects";
import {
  FaBirthdayCake,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaBriefcase,
  FaCalendarAlt,
  FaCheckCircle,
  FaPhoneAlt,
  FaRocket,
  FaLaptopCode,
  FaTrophy,
  FaEnvelope,
} from "react-icons/fa";

const HIGHLIGHT_COLORS = ['#FDE68A', '#A7E8BD', '#FCE7F3', '#DBEAFE'];

const STATUS_STYLE = {
  'Current':       { bg: '#A7E8BD', color: '#18181B' },
  'Hiện tại':      { bg: '#A7E8BD', color: '#18181B' },
  'Completed':     { bg: '#F3EFE6', color: '#18181B' },
  'Đã hoàn thành': { bg: '#F3EFE6', color: '#18181B' },
};

const About = () => {
  const { t, i18n } = useTranslation();
  const isEn = (i18n.language || 'vi').startsWith('en');
  const { personalInfo, highlights, experience, languages } = useTranslatedData();
  const [showFullStory, setShowFullStory] = useState(false);
  const [showDossierTable, setShowDossierTable] = useState(false);
  const [expandedExpIds, setExpandedExpIds] = useState({});

  const fullStoryText = personalInfo.story?.content || personalInfo.bio || '';
  const storyParagraphs = fullStoryText.split('\n\n');
  const introParagraphs = storyParagraphs.slice(0, 2).join('\n\n');
  const extraParagraphs = storyParagraphs.slice(2).join('\n\n');

  const markdownLinkComponents = {
    a: ({ href, children, ...props }) => {
      const isInternal = href && (href.startsWith('/') || href.startsWith('#'));
      if (isInternal) {
        return (
          <Link
            to={href}
            style={{
              color: '#2563EB',
              fontWeight: 700,
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
            }}
            {...props}
          >
            {children}
          </Link>
        );
      }
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: '#2563EB',
            fontWeight: 700,
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
          }}
          {...props}
        >
          {children}
        </a>
      );
    },
  };

  return (
    <div
      itemScope
      itemType="https://schema.org/Person"
      style={{ paddingTop: '24px', paddingBottom: '88px' }}
    >
      <meta itemProp="name" content="Lê Trí Trung" />
      <meta itemProp="alternateName" content="Le Tri Trung" />
      <meta itemProp="birthDate" content="2005-05-26" />
      <meta itemProp="jobTitle" content="IT Business Analyst & Product Team Lead" />
      <link itemProp="url" href="https://www.letritrung.id.vn/about" />

      {/* ── NOTEBOOK TAB HEADER BAR ── */}
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '12px',
        fontWeight: 700,
        color: 'var(--color-ink)',
        marginBottom: '28px',
        padding: '10px 16px',
        backgroundColor: 'var(--color-card-bg)',
        borderRadius: '6px',
        border: '1.5px solid var(--color-border-strong)',
        boxShadow: '3px 3px 0px #18181B',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px',
      }}>
        <div>
          <span style={{ color: '#18A96B' }}>{'// '}</span>
          <span>DOSSIER_BA_PROFILE.MD</span>
          <span style={{ color: 'var(--color-ink-soft)', marginLeft: '14px' }}>{'/* IT Business Analyst & Product Team Lead @ SynapForge Solutions */'}</span>
        </div>
        <span className="sticky-note-tag" style={{ backgroundColor: '#F5C242', fontSize: '14px', padding: '3px 10px', transform: 'rotate(-1.5deg)' }}>
          ✎ verified bio
        </span>
      </div>

      {/* ── STORY + POLAROID & PERSONAL DOSSIER ── */}
      <div
        className="grid-2col"
        style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(310px, 0.9fr)', gap: '32px', alignItems: 'start', marginBottom: '64px' }}
      >
        {/* Story Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="notebook-card"
          style={{ padding: '28px 30px', position: 'relative' }}
        >
          <span className="notebook-boxed-label" style={{ marginBottom: '18px' }}>
            ✎ {personalInfo.story?.title || 'My Journey'}
          </span>

          <div style={{ fontSize: '16px', fontWeight: 400, lineHeight: 1.72, color: 'var(--color-ink)' }}>
            <Markdown components={markdownLinkComponents}>{introParagraphs}</Markdown>

            {extraParagraphs && (
              <>
                <div
                  style={{
                    maxHeight: showFullStory ? '2200px' : '0px',
                    opacity: showFullStory ? 1 : 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease',
                  }}
                >
                  <Markdown components={markdownLinkComponents}>{extraParagraphs}</Markdown>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFullStory((v) => !v)}
                  className="badge-keycap-3d"
                  style={{
                    '--keycap-bg': showFullStory ? '#FAF8F3' : '#FDE68A',
                    marginTop: '12px',
                    cursor: 'pointer',
                  }}
                  aria-expanded={showFullStory}
                >
                  {showFullStory
                    ? (isEn ? 'Collapse Story ▴' : 'Thu gọn câu chuyện ▴')
                    : (isEn ? 'Read Full Journey & Flagship Projects ▾' : 'Đọc tiếp toàn bộ hành trình & dự án ▾')}
                </button>
              </>
            )}
          </div>

          {/* Perforated Stamp Quick Links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '24px', paddingTop: '18px', borderTop: '1.5px dashed var(--color-hairline)' }}>
            <Link
              to="/resume"
              data-cursor="BA CV & Drive"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                padding: '7px 14px', borderRadius: '999px',
                backgroundColor: '#F5C242', color: '#18181B',
                border: '1.5px solid #18181B', boxShadow: '2px 2px 0px #18181B',
                fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, textDecoration: 'none',
              }}
            >
              <FaRocket size={11} /> {isEn ? "BA CV & SRS Google Drive" : "CV BA & Kho Tài Liệu SRS"}
            </Link>
            <Link
              to="/projects/26"
              data-cursor="Biensovip.com"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                padding: '7px 14px', borderRadius: '999px',
                backgroundColor: '#DBEAFE', color: '#18181B',
                border: '1.5px solid #18181B', boxShadow: '2px 2px 0px #18181B',
                fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, textDecoration: 'none',
              }}
            >
              <FaLaptopCode size={11} /> {isEn ? "Biensovip Case Study" : "Case Study Biển Số VIP"}
            </Link>
            <Link
              to="/achievements?tab=prizes"
              data-cursor="Hackathon"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                padding: '7px 14px', borderRadius: '999px',
                backgroundColor: '#A7E8BD', color: '#18181B',
                border: '1.5px solid #18181B', boxShadow: '2px 2px 0px #18181B',
                fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, textDecoration: 'none',
              }}
            >
              <FaTrophy size={11} /> {isEn ? "Hackathon Champion 2026" : "Quán Quân Hackathon 2026"}
            </Link>
            <Link
              to="/contact"
              data-cursor="Contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                padding: '7px 14px', borderRadius: '999px',
                backgroundColor: '#FCE7F3', color: '#18181B',
                border: '1.5px solid #18181B', boxShadow: '2px 2px 0px #18181B',
                fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700, textDecoration: 'none',
              }}
            >
              <FaEnvelope size={11} /> {isEn ? "Direct Contact" : "Liên Hệ Trực Tiếp"}
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Sculpted Arch Dome Portrait Slideshow + Personal Dossier Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Sculpted Arch Dome Portrait */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="arch-photo-frame" style={{ width: '255px', transform: 'rotate(1.6deg)' }}>
              <div className="washi-tape-tl" />
              <div className="washi-tape-tr" />
              <div className="arch-photo-inner" style={{ aspectRatio: '4/4.5' }}>
                <KenBurnsSlides
                  images={[
                    NewAvatar,
                    "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962693/my-website/assets/educationMemories/Malaysia_Memory.jpg",
                    "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579587/my-website/assets/prizes/2026_1_HackathonCV_1.jpg",
                  ]}
                  alt="Lê Trí Trung"
                  aspectRatio="4/4.5"
                  borderRadius="999px 999px 18px 18px"
                  intervalMs={3700}
                  cursorLabel={isEn ? 'Next Photo' : 'Đổi ảnh'}
                />
              </div>
              <div className="polaroid-caption">Lê Trí Trung • IT Business Analyst</div>
            </div>
          </div>

          <div
            className="notebook-card"
            style={{ backgroundColor: 'var(--color-surface-soft)', padding: '24px' }}
          >
            <p style={{
              fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700,
              letterSpacing: '0.06em', textTransform: 'uppercase',
              color: 'var(--color-ink)', marginBottom: '16px',
            }}>★ {t('about.personalInfoLabel')}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { icon: FaBirthdayCake, label: t('about.dateOfBirth'), value: personalInfo.contact?.birthday },
                { icon: FaPhoneAlt,      label: t('about.phoneLabel') || (isEn ? "Phone / Zalo" : "Điện thoại / Zalo"), value: personalInfo.contact?.phone || "+84 912158715" },
                { icon: FaMapMarkerAlt,  label: t('about.location'),    value: personalInfo.contact?.location },
                { icon: FaGraduationCap, label: t('about.education'),   value: t('about.educationValue') },
                { icon: FaBriefcase,     label: t('about.specialization'), value: t('about.specializationValue') },
              ].filter(i => i.value).map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '10px 14px',
                    backgroundColor: 'var(--color-card-bg)', borderRadius: '16px',
                    border: '1.5px solid var(--color-border-strong)',
                    boxShadow: '2px 2px 0px #18181B',
                  }}
                >
                  <item.icon style={{ color: '#2563EB', flexShrink: 0 }} size={15} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--color-ink-soft)', marginBottom: '2px' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-ink)' }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real Fieldwork & Activity Highlights Card — balances right column height with real photos */}
          <div
            className="notebook-card"
            style={{ backgroundColor: 'var(--color-card-bg)', padding: '22px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', gap: '8px' }}>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700,
                letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--color-ink)',
              }}>
                ★ {isEn ? 'FIELDWORK & MILESTONES' : 'HÌNH ẢNH HOẠT ĐỘNG THỰC TẾ'}
              </span>
              <span className="sticky-note-tag" style={{ backgroundColor: '#A7E8BD', fontSize: '13px', padding: '2px 10px' }}>
                2024 – 2026
              </span>
            </div>

            <div style={{ borderRadius: '18px', overflow: 'hidden', border: '1.5px solid #18181B', marginBottom: '14px' }}>
              <KenBurnsSlides
                images={[
                  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579587/my-website/assets/prizes/2026_1_HackathonCV_1.jpg",
                  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962693/my-website/assets/educationMemories/Malaysia_Memory.jpg",
                  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962688/my-website/assets/educationMemories/FPT_University.jpg",
                  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962564/my-website/assets/activities/FPTU_To_Chuc_Su_Kien.jpg",
                ]}
                alt="Lê Trí Trung Fieldwork & Milestones"
                aspectRatio="16/10"
                borderRadius="16px"
                intervalMs={3800}
                cursorLabel={isEn ? 'Next Memory' : 'Đổi ảnh'}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {[
                { badge: '🏆 Champion', text: isEn ? 'Hackathon CV 2026' : 'Quán Quân CV 2026', bg: '#FDE68A' },
                { badge: '📄 Co-Author', text: isEn ? 'ICTA 2026 Paper' : 'Bài báo ICTA 2026', bg: '#DBEAFE' },
                { badge: '✈️ Global', text: isEn ? 'TAR UMT Malaysia' : 'Giao lưu Malaysia', bg: '#A7E8BD' },
                { badge: '📋 IT BA', text: isEn ? '370+ Atomic FRs' : '370+ Atomic FRs', bg: '#FCE7F3' },
              ].map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '14px',
                    backgroundColor: m.bg,
                    border: '1.5px solid #18181B',
                    boxShadow: '2px 2px 0px #18181B',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', fontWeight: 700, color: '#18181B' }}>{m.badge}</div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#18181B', marginTop: '2px' }}>{m.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── COLLAPSIBLE VERIFIED IDENTITY DOSSIER TABLE (100% SEO DOM) ── */}
      <section aria-labelledby="verified-identity-table-title" style={{ marginBottom: '56px' }}>
        <div
          className="notebook-card"
          style={{
            backgroundColor: 'var(--color-card-bg)',
            padding: 'clamp(18px, 2.5vw, 28px)',
            borderRadius: '26px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span className="notebook-boxed-label" style={{ marginBottom: '6px' }}>
                ✓ {isEn ? 'VERIFIED ENTITY RECORD' : 'DỮ LIỆU ĐỊNH DANH CHÍNH THỨC'}
              </span>
              <h2
                id="verified-identity-table-title"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(18px, 2.4vw, 25px)',
                  fontWeight: 800,
                  color: 'var(--color-ink)',
                  margin: '6px 0 0 0',
                }}
              >
                {isEn
                  ? 'Lê Trí Trung — Quick Fact Sheet & Credentials'
                  : 'Hồ Sơ Định Danh Lê Trí Trung — Tóm Tắt Xác Thực'}
              </h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setShowDossierTable((v) => !v)}
                className="badge-keycap-3d"
                style={{
                  '--keycap-bg': '#F5C242',
                  cursor: 'pointer',
                }}
                aria-expanded={showDossierTable}
              >
                {showDossierTable
                  ? (isEn ? 'Hide Fact Sheet ▴' : 'Ẩn bảng tóm tắt ▴')
                  : (isEn ? 'Show 6-Point Fact Sheet ▾' : 'Xem bảng tóm tắt định danh ▾')}
              </button>

              <Link
                to="/resume"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  backgroundColor: '#A7E8BD',
                  color: '#18181B',
                  border: '1.5px solid #18181B',
                  boxShadow: '2px 2px 0px #18181B',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                <span>{isEn ? 'Bilingual PDF CV →' : 'CV PDF Song Ngữ →'}</span>
              </Link>
            </div>
          </div>

          <div
            style={{
              maxHeight: showDossierTable ? '1200px' : '0px',
              opacity: showDossierTable ? 1 : 0,
              overflow: 'hidden',
              marginTop: showDossierTable ? '18px' : '0px',
              transition: 'max-height 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, margin-top 0.3s ease',
            }}
          >
            <div
              className="grid-2col"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '12px',
              }}
            >
              {[
                {
                  label: isEn ? 'Full Name & Handle' : 'Họ và tên / Định danh',
                  value: 'Lê Trí Trung (Le Tri Trung · @trung2605)',
                },
                {
                  label: isEn ? 'Date of Birth & Location' : 'Ngày sinh & Nơi làm việc',
                  value: isEn ? '26/05/2005 — Da Nang & Ho Chi Minh City, Vietnam' : '26/05/2005 — TP. Đà Nẵng & TP. Hồ Chí Minh',
                },
                {
                  label: isEn ? 'Target Career Role' : 'Định hướng vị trí mục tiêu',
                  value: isEn
                    ? 'Business Analyst (IT BA / Product Analyst) — Requirements, BPMN/UML, SQL & UAT'
                    : 'Business Analyst (IT BA / Product Analyst) — Khảo sát yêu cầu, BRD/SRS, BPMN/UML, SQL & UAT',
                },
                {
                  label: isEn ? 'Academic Background' : 'Học vấn & Quốc tế',
                  value: isEn
                    ? 'FPT University (Software Engineering, Grad 12/2026, GPA 3.4/4.0) · TAR UMT Malaysia Exchange · Phan Châu Trinh High School (GPA 9.2/10.0)'
                    : 'ĐH FPT (Kỹ thuật Phần mềm, Tốt nghiệp 12/2026, GPA 3.4/4.0) · Giao lưu ĐH TAR UMT Malaysia · THPT Phan Châu Trinh (GPA 9.2/10.0)',
                },
                {
                  label: isEn ? 'Major Awards & Publications' : 'Giải thưởng & Công bố khoa học',
                  value: isEn
                    ? '1st Place Hackathon Computer Vision 2026 (SIT Singapore) · Co-Author ICTA 2026 Paper · Finalist InnoCodeCamp 2025 & ResFes 2024'
                    : 'Quán quân Hackathon Computer Vision 2026 (SIT Singapore) · Đồng tác giả bài báo quốc tế ICTA 2026 · Chung kết InnoCodeCamp 2025 & ResFes 2024',
                },
                {
                  label: isEn ? 'Flagship Production Systems' : 'Hệ thống thực chiến chủ lực',
                  value: isEn
                    ? 'Biensovip.com (30-day MVP, 1.1M+ VPA, 2,772+ TCs) · BrandHub (141 FRs, 79 Mobile screens, 2,500+ UAT) · The MC Hub (87 MCs, 10-Metric DSP)'
                    : 'Biensovip.com (MVP 30 ngày, 1,1M+ bản ghi VPA, 2.772+ ca test) · BrandHub (141 FRs, 79 màn hình Mobile, 2.500+ UAT) · The MC Hub (87 MC, 10-Metric DSP)',
                },
              ].map((row, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '18px',
                    backgroundColor: 'var(--color-canvas)',
                    border: '1.5px solid var(--color-border-strong)',
                    boxShadow: '2px 2px 0px #18181B',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10.5px',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      color: '#2563EB',
                      marginBottom: '4px',
                    }}
                  >
                    {row.label}
                  </div>
                  <div style={{ fontSize: '13.8px', fontWeight: 700, color: 'var(--color-ink)', lineHeight: 1.5 }}>
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE TIMELINE (CONCISE EXPANDABLE DOSSIER CARDS) ── */}
      {experience && experience.length > 0 && (
        <section style={{ marginBottom: '56px' }}>
          <div style={{ marginBottom: '24px' }}>
            <span className="notebook-boxed-label" style={{ marginBottom: '10px' }}>
              ▤ {t('about.experienceLabel')}
            </span>
            <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 36px)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em', color: 'var(--color-ink)', margin: '8px 0 0 0' }}>
              <WordReveal text={t('about.experienceTitle')} />
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {experience.map((exp) => {
              const statusStyle = STATUS_STYLE[exp.status] || { bg: '#F3EFE6', color: '#18181B' };
              const isExpanded = Boolean(expandedExpIds[exp.id]);
              return (
                <div
                  key={exp.id}
                  className="notebook-card"
                  style={{
                    padding: '22px 26px',
                    borderLeft: `6px solid ${exp.color || '#2563EB'}`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                        <h3 style={{ fontSize: '17.5px', fontWeight: 800, color: 'var(--color-ink)', margin: 0 }}>{exp.role}</h3>
                        <span style={{
                          padding: '3px 10px', borderRadius: '999px',
                          fontSize: '10.5px', fontFamily: 'var(--font-mono)', fontWeight: 700,
                          letterSpacing: '0.05em', textTransform: 'uppercase',
                          backgroundColor: statusStyle.bg, color: statusStyle.color,
                          border: '1px solid #18181B',
                        }}>
                          {exp.status}
                        </span>
                      </div>
                      <p style={{ fontSize: '14.5px', fontWeight: 700, color: '#2563EB', margin: 0 }}>{exp.company}</p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px', flexShrink: 0 }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', fontWeight: 700, color: 'var(--color-ink-soft)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <FaCalendarAlt size={10} /> {exp.duration}
                      </span>
                      <span style={{
                        padding: '3px 10px', borderRadius: '999px',
                        fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700,
                        textTransform: 'uppercase',
                        backgroundColor: 'var(--color-surface-soft)', color: 'var(--color-ink)',
                        border: '1px solid var(--color-border-strong)',
                      }}>
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <div
                    style={
                      isExpanded
                        ? { fontSize: '14.5px', lineHeight: 1.65, color: 'var(--color-ink-soft)', marginBottom: '12px' }
                        : {
                            fontSize: '14.5px',
                            lineHeight: 1.6,
                            color: 'var(--color-ink-soft)',
                            marginBottom: '10px',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }
                    }
                  >
                    <Markdown>{exp.description}</Markdown>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {exp.skills.map((skill, si) => (
                        <span key={si} style={{
                          padding: '4px 11px', borderRadius: '999px',
                          fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 600,
                          backgroundColor: 'var(--color-surface-soft)', color: 'var(--color-ink)',
                          border: '1px solid var(--color-border-strong)',
                          display: 'flex', alignItems: 'center', gap: '5px',
                        }}>
                          <FaCheckCircle size={9} style={{ color: '#18A96B' }} /> {skill}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedExpIds((prev) => ({ ...prev, [exp.id]: !prev[exp.id] }))}
                      style={{
                        background: 'none',
                        border: 'none',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: 800,
                        color: '#2563EB',
                        cursor: 'pointer',
                        padding: '2px 4px',
                      }}
                    >
                      {isExpanded ? (isEn ? 'Show less ▴' : 'Thu gọn ▴') : (isEn ? 'Details ▾' : 'Xem chi tiết ▾')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ── HIGHLIGHTS (4 CORE PILLARS) ── */}
      {highlights && highlights.length > 0 && (
        <section style={{ marginBottom: '56px' }}>
          <div style={{ marginBottom: '24px' }}>
            <span className="notebook-boxed-label" style={{ marginBottom: '10px' }}>
              ✦ {t('about.highlightsLabel')}
            </span>
            <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 38px)', fontWeight: 800, lineHeight: 1.15, color: 'var(--color-ink)', margin: '8px 0 0 0' }}>
              <WordReveal text={t('about.highlightsTitle')} />
            </h2>
          </div>
          <div
            className="grid-2col"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}
          >
            {highlights.map((item, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: HIGHLIGHT_COLORS[i % HIGHLIGHT_COLORS.length],
                  borderRadius: '24px',
                  border: '1.5px solid #18181B',
                  boxShadow: '4px 4px 0px #18181B',
                  padding: '22px',
                  color: '#18181B',
                }}
              >
                <div style={{ fontSize: '24px', marginBottom: '10px', display: 'flex', alignItems: 'center' }}>{item.icon}</div>
                <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#18181B', margin: '0 0 6px 0' }}>{item.title}</h3>
                <p style={{ fontSize: '13.8px', fontWeight: 500, lineHeight: 1.55, color: '#27272A', margin: 0 }}>{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── LANGUAGES (MINT STAMP BLOCK) ── */}
      <div
        style={{
          backgroundColor: '#A7E8BD',
          borderRadius: '28px',
          border: '2px solid #18181B',
          boxShadow: '5px 5px 0px #18181B',
          padding: '28px',
          marginBottom: '56px',
        }}
      >
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#18181B', marginBottom: '6px' }}>
          ★ {t('about.languagesLabel')}
        </p>
        <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 30px)', fontWeight: 800, color: '#18181B', marginBottom: '20px' }}>
          {t('about.languagesTitle')}
        </h2>
        <div className="grid-3col" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {languages.map((lang, i) => (
            <div
              key={i}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                padding: '18px',
                border: '1.5px solid #18181B',
                boxShadow: '3px 3px 0px #18181B',
              }}
            >
              <div style={{ fontSize: '26px', marginBottom: '6px' }}>{lang.flag}</div>
              <h3 style={{ fontSize: '16.5px', fontWeight: 800, color: '#18181B', margin: '0 0 4px 0' }}>{lang.name}</h3>
              <p style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', color: '#18A96B', marginBottom: '10px' }}>{lang.level}</p>

              <div style={{ height: '6px', backgroundColor: '#E4E4E7', border: '1px solid #18181B', borderRadius: '4px', marginBottom: '8px', overflow: 'hidden' }}>
                <div style={{ width: `${lang.proficiency}%`, height: '100%', backgroundColor: '#18A96B' }} />
              </div>
              <p style={{ fontSize: '12.8px', fontWeight: 500, color: '#3F3F46', margin: 0 }}>{lang.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── IMAGE SLIDER ── */}
      <div>
        <span className="notebook-boxed-label" style={{ marginBottom: '18px' }}>
          📸 {t('about.galleryLabel')}
        </span>
        <div style={{ marginTop: '14px' }}>
          <ImageSlider />
        </div>
      </div>
    </div>
  );
};

export default About;
