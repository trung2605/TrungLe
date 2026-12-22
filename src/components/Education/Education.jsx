import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  FaCalendarAlt, 
  FaStar, 
  FaArrowLeft, 
  FaArrowRight, 
  FaCheckCircle, 
  FaLaptopCode, 
  FaGraduationCap, 
  FaGlobeAmericas, 
  FaRocket,
  FaMapMarkerAlt,
  FaUsers,
  FaAward,
  FaExternalLinkAlt
} from 'react-icons/fa';
import { useTranslatedData } from '../../hooks/useTranslatedData';
import Markdown from 'react-markdown';
import { useTranslation } from 'react-i18next';
import MemoryGallery from './MemoryGallery';
import './Education.scss';

const CATEGORY_CONFIG = {
  'main': {
    color: '#059669',
    lightBg: '#ecfdf5',
    border: '#a7f3d0',
    icon: FaRocket,
    category: 'startup',
    labelVi: 'IT Business Analyst & Product',
    labelEn: 'IT Business Analyst & Product',
    locationVi: 'TP.HCM & Đà Nẵng',
    locationEn: 'HCMC & Da Nang, Vietnam',
    roleTagVi: 'IT Business Analyst & Trưởng nhóm Sản phẩm',
    roleTagEn: 'IT Business Analyst & Product Team Lead',
    metrics: [
      { labelVi: 'Tài liệu đặc tả', labelEn: 'SRS Specifications', val: '374 Atomic FRs · 460+ VP UML' },
      { labelVi: 'Sản phẩm vận hành', labelEn: 'Live Products', val: 'biensovip.com · brandhub.id.vn' },
      { labelVi: 'Kiểm thử nghiệm thu', labelEn: 'UAT & QA Coverage', val: '8,872 Verified TCs (100% Pass)' }
    ]
  },
  'feature/enterprise-ojt': {
    color: '#d97706',
    lightBg: '#fffbeb',
    border: '#fde68a',
    icon: FaLaptopCode,
    category: 'enterprise',
    labelVi: 'Thực tập Doanh nghiệp (FSoft)',
    labelEn: 'Enterprise Internship (FSoft)',
    locationVi: 'FPT Software Đà Nẵng',
    locationEn: 'FPT Software Da Nang',
    roleTagVi: 'Thực tập sinh Kỹ thuật Phần mềm',
    roleTagEn: 'Software Engineering Intern',
    metrics: [
      { labelVi: 'Môi trường làm việc', labelEn: 'Environment', val: 'Agile / Scrum chuẩn FSoft' },
      { labelVi: 'Nền tảng công nghệ', labelEn: 'Tech Platform', val: 'OutSystems & Spring Boot' },
      { labelVi: 'Đánh giá thực tập', labelEn: 'OJT Rating', val: 'Passed (Xuất sắc)' }
    ]
  },
  'academic/cs-research': {
    color: '#7c3aed',
    lightBg: '#faf5ff',
    border: '#ddd6fe',
    icon: FaGraduationCap,
    category: 'academic',
    labelVi: 'Đại học FPT & Nghiên cứu AI',
    labelEn: 'FPT University & AI Research',
    locationVi: 'Trường Đại học FPT',
    locationEn: 'FPT University',
    roleTagVi: 'Đã tốt nghiệp (12/2026) · Cử nhân Kỹ thuật Phần mềm',
    roleTagEn: 'Graduated (12/2026) · B.S. Software Engineering',
    metrics: [
      { labelVi: 'Giải thưởng Quốc tế', labelEn: 'International Award', val: 'Quán Quân SIT Singapore 2026' },
      { labelVi: 'Công bố khoa học', labelEn: 'Research Paper', val: 'Đồng tác giả ICTA 2026' },
      { labelVi: 'Điểm trung bình tích lũy', labelEn: 'Cumulative GPA', val: 'GPA 3.4/4.0 (Đã tốt nghiệp 12/2026)' }
    ]
  },
  'global/mobility-exchange': {
    color: '#2563eb',
    lightBg: '#eff6ff',
    border: '#bfdbfe',
    icon: FaGlobeAmericas,
    category: 'global',
    labelVi: 'Du học Chuyển tiếp Quốc tế',
    labelEn: 'Global Mobility & Exchange',
    locationVi: 'Kuala Lumpur, Malaysia',
    locationEn: 'Kuala Lumpur, Malaysia',
    roleTagVi: 'Đại diện sinh viên trao đổi FPTU',
    roleTagEn: 'FPTU Exchange Representative',
    metrics: [
      { labelVi: 'Tổ chức giáo dục', labelEn: 'Institution', val: 'TAR UMT Malaysia' },
      { labelVi: 'Chứng chỉ ngoại ngữ', labelEn: 'English Credential', val: 'IELTS Academic 6.0' },
      { labelVi: 'Kỹ năng nâng cao', labelEn: 'Core Gain', val: 'Biên soạn SRS song ngữ' }
    ]
  },
  'foundation/stem-roots': {
    color: '#0891b2',
    lightBg: '#ecfeff',
    border: '#a5f3fc',
    icon: FaStar,
    category: 'roots',
    labelVi: 'Trung học Phổ thông',
    labelEn: 'High School Foundation',
    locationVi: 'THPT Phan Châu Trinh, Đà Nẵng',
    locationEn: 'Phan Chau Trinh High School',
    roleTagVi: 'Tốt nghiệp loại Giỏi / Xuất sắc',
    roleTagEn: 'Graduated with Honors',
    metrics: [
      { labelVi: 'Điểm trung bình', labelEn: 'Graduation GPA', val: '9.2 / 10.0' },
      { labelVi: 'Giải thưởng cấp trường', labelEn: 'School Award', val: 'Giải Nhất Ứng Xử (2022)' },
      { labelVi: 'Định hướng chuyên môn', labelEn: 'Career Orientation', val: 'Kỹ thuật Phần mềm' }
    ]
  }
};

const MILESTONE_LINKS = {
  1: [
    {
      type: 'service',
      titleVi: 'CV IT Business Analyst & Kho Tài Liệu SRS',
      titleEn: 'IT Business Analyst CV & SRS Google Drive',
      descVi: 'Xem trực tuyến CV BA song ngữ kèm kho Google Drive chứa 374 Atomic FRs, 460+ sơ đồ VP UML/BPMN và 8.872 Test Cases',
      descEn: 'View bilingual BA CVs and live Google Drive folders containing 374 Atomic FRs, 460+ VP UMLs, and 8,872 verified test suites',
      path: '/resume',
      badgeVi: 'Hồ Sơ Nghiệp Vụ BA',
      badgeEn: 'BA Dossier & CV',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579575/my-website/assets/projects/screenshots/01-landing.png',
      isExternal: false,
      color: '#059669',
      bg: '#ecfdf5'
    },
    {
      type: 'project',
      titleVi: 'Case Study: Biensovip — Sàn Biển Số Đẹp',
      titleEn: 'Case Study: Biensovip Marketplace',
      descVi: 'Nền tảng thực tế xử lý 100+ visits/ngày, VietQR webhook <0.5s, Clean Architecture .NET 8 & PostgreSQL',
      descEn: 'Production marketplace with 100+ daily visits, automated VietQR, Clean Architecture .NET 8 & PostgreSQL',
      path: '/projects/26',
      badgeVi: 'Dự Án Tiêu Biểu',
      badgeEn: 'Flagship Project',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789353578/my-website/assets/projects/screenshots/biensovip_1_home.png',
      isExternal: false,
      color: '#2563eb',
      bg: '#eff6ff'
    },
    {
      type: 'external',
      titleVi: 'Trải Nghiệm Live: biensovip.com',
      titleEn: 'Live Production: biensovip.com',
      descVi: 'Khám phá trực tiếp website thương mại đang hoạt động do chính team xây dựng và vận hành',
      descEn: 'Directly explore the active production marketplace deployed and operated by our team',
      path: 'https://biensovip.com',
      badgeVi: 'Sản Phẩm Đang Chạy',
      badgeEn: 'Live Website',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789353581/my-website/assets/projects/screenshots/biensovip_2_detail.png',
      isExternal: true,
      color: '#d97706',
      bg: '#fffbeb'
    }
  ],
  2: [
    {
      type: 'project',
      titleVi: 'Case Study: BrandHub — Hệ Sinh Thái SaaS Đa Kênh',
      titleEn: 'Case Study: BrandHub Omnichannel SaaS',
      descVi: 'Áp dụng quy trình Agile/Scrum (16 Sprints, 525 man-days) cho hệ thống 141 Atomic FRs, 97 PG + 52 Mongo và 2.512 ca UAT (100% Vòng 3)',
      descEn: 'Enterprise Agile/Scrum (16 Sprints, 525 man-days) applied to 141 Atomic FRs, 97 PG + 52 Mongo, and 2,512 UAT TCs (100% R3 Pass)',
      path: '/projects/14',
      badgeVi: 'Hệ Thống Doanh Nghiệp',
      badgeEn: 'Enterprise System',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579601/my-website/assets/projects/screenshots/DA-D19-01.png',
      isExternal: false,
      color: '#d97706',
      bg: '#fffbeb'
    },
    {
      type: 'service',
      titleVi: 'Dịch Vụ: Phát Triển Phần Mềm Doanh Nghiệp',
      titleEn: 'Services: Enterprise Software Delivery',
      descVi: 'Quy trình chuẩn Agile / Scrum FSoft được áp dụng trực tiếp vào các dự án khách hàng của đội ngũ',
      descEn: 'Enterprise Agile / Scrum workflow applied directly to our client software development packages',
      path: '/dich-vu',
      badgeVi: 'Giải Pháp Đội Ngũ',
      badgeEn: 'Team Solution',
      image: '/branding/preview-dich-vu-hero.png',
      isExternal: false,
      color: '#059669',
      bg: '#ecfdf5'
    }
  ],
  3: [
    {
      type: 'project',
      titleVi: 'Dự Án: ThreadLearn AI (Bài Báo Quốc Tế ICTA 2026)',
      titleEn: 'Project: ThreadLearn AI (ICTA 2026 Paper)',
      descVi: 'Mô hình Qwen2.5-Coder 1.5B + QLoRA kết hợp Hybrid RAG (BM25 + AST) sửa lỗi bất đồng bộ JavaScript đạt 73,3%',
      descEn: 'Fine-tuned 1.5B LLM with Hybrid AST RAG pipeline outperforming GPT-3.5 at fixing JS concurrency bugs (73.3%)',
      path: '/projects/24',
      badgeVi: 'Công Bố ICTA 2026',
      badgeEn: 'ICTA 2026 Paper',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579605/my-website/assets/projects/screenshots/slide_07_pipeline.png',
      isExternal: false,
      color: '#7c3aed',
      bg: '#faf5ff'
    },
    {
      type: 'project',
      titleVi: 'Dự Án: Job Finder — 56 Atomic FRs, 81 VP UML & 1.292 TCs',
      titleEn: 'Project: Job Finder — 56 Atomic FRs, 81 VP UML & 1,292 TCs',
      descVi: 'Nền tảng tuyển dụng 3 tác nhân (Candidate, Employer, Admin): ERD 42 bảng PostgreSQL 16, AI CV–JD (P@5=89,6%) & PayOS VIP Webhook',
      descEn: '3-actor hiring platform: 42-table PostgreSQL 16 ERD, AI CV–JD matching (P@5=89.6%), PayOS VIP webhook & 6-way 1-to-1 RTM',
      path: '/projects/1',
      badgeVi: 'Case Study BA #4',
      badgeEn: 'BA Case Study #4',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579568/my-website/assets/projects/screenshots/yfy17yiopbaz9vlzvv1m.png',
      isExternal: false,
      color: '#2563eb',
      bg: '#eff6ff'
    },
    {
      type: 'blog',
      titleVi: 'Bài Viết Kỹ Thuật: Nghiên Cứu ThreadLearn AI',
      titleEn: 'Technical Article: ThreadLearn AI Research',
      descVi: 'Phân tích chi tiết quy trình huấn luyện QLoRA, AST parsing và kết quả benchmark học thuật',
      descEn: 'In-depth breakdown of QLoRA fine-tuning, AST retrieval pipeline, and benchmark results',
      path: '/blog/threadlearn-javascript-concurrency-bugs',
      badgeVi: 'Bài Viết Kỹ Thuật',
      badgeEn: 'Tech Deep-Dive',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579607/my-website/assets/projects/screenshots/slide_11_main_results.png',
      isExternal: false,
      color: '#0891b2',
      bg: '#ecfeff'
    }
  ],
  4: [
    {
      type: 'certificate',
      titleVi: 'Chứng Chỉ Trao Đổi Quốc Tế (TAR UMT Malaysia)',
      titleEn: 'International Student Mobility Certificate',
      descVi: 'Chứng nhận hoàn thành chương trình trao đổi học thuật quốc tế tại Kuala Lumpur, Malaysia',
      descEn: 'Certificate of completion for academic mobility program in Kuala Lumpur, Malaysia',
      path: '/achievements?tab=certificates',
      badgeVi: 'Chứng Chỉ Quốc Tế',
      badgeEn: 'Global Certificate',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962693/my-website/assets/educationMemories/Malaysia_Memory.jpg',
      isExternal: false,
      color: '#2563eb',
      bg: '#eff6ff'
    },
    {
      type: 'activity',
      titleVi: 'Hoạt Động Cộng Đồng: Điều Phối The Dreamers & MC 50+ Sự Kiện',
      titleEn: 'Community Leadership: The Dreamers & Event MC (50+ Events)',
      descVi: 'Tuyển dụng và điều phối 30+ tình nguyện viên giảng dạy kỹ năng số, kết hợp dẫn dắt 50+ sự kiện quy mô 1.000+ khán giả',
      descEn: 'Recruited and coordinated 30+ student volunteers while hosting 50+ university & tech events (600–1,000+ attendees)',
      path: '/achievements#activities',
      badgeVi: 'Lãnh Đạo & Cộng Đồng',
      badgeEn: 'Leadership & Impact',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962681/my-website/assets/activities/Du_An_Dream_High.jpg',
      isExternal: false,
      color: '#059669',
      bg: '#ecfdf5'
    }
  ],
  5: [
    {
      type: 'prize',
      titleVi: 'Bảng Thành Tích & Giải Thưởng Học Thuật',
      titleEn: 'Academic Honors & Competition Awards',
      descVi: 'Xem danh sách toàn bộ huy chương, học bổng và các giải thưởng học thuật đạt được',
      descEn: 'Explore the full list of medals, scholarships, and academic honors received',
      path: '/achievements?tab=prizes',
      badgeVi: 'Giải Thưởng Học Thuật',
      badgeEn: 'Academic Awards',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962694/my-website/assets/educationMemories/PCT_Graduation_Memory.jpg',
      isExternal: false,
      color: '#0891b2',
      bg: '#ecfeff'
    },
    {
      type: 'projects',
      titleVi: 'Khám Phá Toàn Bộ Danh Mục 10+ Dự Án',
      titleEn: 'Explore Full 10+ Projects Portfolio',
      descVi: 'Tổng hợp đầy đủ các dự án phần mềm từ đồ án nền tảng đến các hệ thống thương mại thực tế',
      descEn: 'Comprehensive portfolio spanning foundational apps to active production platforms',
      path: '/projects',
      badgeVi: 'Tất Cả Dự Án',
      badgeEn: 'All Projects',
      image: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579568/my-website/assets/projects/screenshots/yfy17yiopbaz9vlzvv1m.png',
      isExternal: false,
      color: '#7c3aed',
      bg: '#faf5ff'
    }
  ]
};

const Education = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const { education = [] } = useTranslatedData();
  const [searchParams] = useSearchParams();

  const [selectedMilestoneId, setSelectedMilestoneId] = useState(education[0]?.id || 1);
  const [filterCategory, setFilterCategory] = useState('all');

  // Handle milestone query param from other pages
  useEffect(() => {
    const milestoneParam = searchParams.get('milestone');
    if (milestoneParam) {
      const parsed = parseInt(milestoneParam, 10);
      if (!isNaN(parsed) && education.some(e => e.id === parsed)) {
        setSelectedMilestoneId(parsed);
      }
    }
  }, [searchParams, education]);

  // Filter education items
  const filteredEducation = education.filter(item => {
    if (filterCategory === 'all') return true;
    const cfg = CATEGORY_CONFIG[item.branch];
    return cfg?.category === filterCategory;
  });

  const activeEdu = education.find(e => e.id === selectedMilestoneId) || education[0];
  const activeIdx = education.findIndex(e => e.id === selectedMilestoneId);
  const activeCfg = CATEGORY_CONFIG[activeEdu?.branch] || CATEGORY_CONFIG['main'];
  const activeLinks = MILESTONE_LINKS[activeEdu?.id] || [];

  const handlePrev = () => {
    if (activeIdx > 0) {
      setSelectedMilestoneId(education[activeIdx - 1].id);
    }
  };

  const handleNext = () => {
    if (activeIdx < education.length - 1) {
      setSelectedMilestoneId(education[activeIdx + 1].id);
    }
  };

  return (
    <div style={{ paddingTop: '28px', paddingBottom: '96px' }}>

      {/* SECTION INTRO */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '8px', 
          padding: '6px 14px', 
          borderRadius: '50px', 
          backgroundColor: 'rgba(5, 150, 105, 0.1)', 
          border: '1px solid rgba(5, 150, 105, 0.25)',
          fontSize: '12px', 
          fontFamily: 'var(--font-sans, sans-serif)',
          fontWeight: '600',
          color: '#059669', 
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          marginBottom: '12px' 
        }}>
          <FaGraduationCap size={13} />
          {isEn ? "01 · Academic & Career Milestones" : "01 · Học Vấn & Cột Mốc Sự Nghiệp"}
        </div>
        <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 36px)', fontWeight: '700', letterSpacing: '-0.5px', margin: '0 0 10px 0', color: 'var(--color-ink)' }}>
          {isEn ? "Professional Experience & Academic Journey" : "Hành Trình Sự Nghiệp & Nền Tảng Học Vấn"}
        </h2>
        <p style={{ fontSize: '15.5px', color: 'var(--color-ink-soft)', margin: 0, maxWidth: '820px', lineHeight: '1.65' }}>
          {isEn
            ? "A concise career & academic dossier for Business Analyst Recruiters and Hiring Managers — covering IT BA & Product Team Lead experience at SynapForge Solutions, FPT Software OJT, SIT Singapore #1 Hackathon, ICTA 2026 research, and FPT University (GPA 3.4/4.0)."
            : "Hồ sơ năng lực tổng hợp dành cho Nhà tuyển dụng Business Analyst — phản ánh lộ trình từ vai trò IT Business Analyst & Trưởng nhóm Sản phẩm tại SynapForge Solutions, kỳ thực tập FPT Software, đến Quán quân Hackathon tại SIT Singapore và tốt nghiệp Đại học FPT (GPA 3.4/4.0)."}
        </p>
      </div>

      {/* EXECUTIVE CAREER DOSSIER CONTAINER (LIGHT THEME) */}
      <div className="career-dossier-wrapper">
        <div className="dossier-card">

          {/* Dossier Top Bar */}
          <div className="dossier-topbar">
            <div className="dossier-status-pill">
              <span className="live-dot" />
              <span>
                {isEn 
                  ? "Current Role: IT Business Analyst & Product Team Lead (HCMC & Da Nang)" 
                  : "Vị trí hiện tại: IT Business Analyst & Trưởng nhóm Sản phẩm (TP.HCM & Đà Nẵng)"}
              </span>
            </div>

            <div className="dossier-counter">
              <FaAward style={{ color: '#059669', marginRight: '6px' }} />
              <span>
                {isEn 
                  ? `${education.length} Milestones Verified` 
                  : `${education.length} Cột mốc thực chiến`}
              </span>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="category-filter-bar">
            <span className="filter-title">{isEn ? "FILTER BY AREA:" : "LỌC THEO LĨNH VỰC:"}</span>
            <div className="filter-buttons-scroll">
              <button
                onClick={() => setFilterCategory('all')}
                className={`category-btn ${filterCategory === 'all' ? 'active' : ''}`}
              >
                {isEn ? `All Milestones (${education.length})` : `Tất cả giai đoạn (${education.length})`}
              </button>
              <button
                onClick={() => setFilterCategory('startup')}
                className={`category-btn ${filterCategory === 'startup' ? 'active' : ''}`}
              >
                <span className="btn-indicator" style={{ backgroundColor: '#059669' }} />
                {isEn ? "IT BA & Product (SynapForge)" : "IT BA & Sản phẩm (SynapForge)"}
              </button>
              <button
                onClick={() => setFilterCategory('enterprise')}
                className={`category-btn ${filterCategory === 'enterprise' ? 'active' : ''}`}
              >
                <span className="btn-indicator" style={{ backgroundColor: '#d97706' }} />
                {isEn ? "FPT Software (OJT)" : "Doanh nghiệp (FPT Software)"}
              </button>
              <button
                onClick={() => setFilterCategory('academic')}
                className={`category-btn ${filterCategory === 'academic' ? 'active' : ''}`}
              >
                <span className="btn-indicator" style={{ backgroundColor: '#7c3aed' }} />
                {isEn ? "University & AI Research" : "Đại học & Nghiên cứu AI"}
              </button>
              <button
                onClick={() => setFilterCategory('global')}
                className={`category-btn ${filterCategory === 'global' ? 'active' : ''}`}
              >
                <span className="btn-indicator" style={{ backgroundColor: '#2563eb' }} />
                {isEn ? "Global Exchange (Malaysia)" : "Trao đổi Quốc tế (Malaysia)"}
              </button>
              <button
                onClick={() => setFilterCategory('roots')}
                className={`category-btn ${filterCategory === 'roots' ? 'active' : ''}`}
              >
                <span className="btn-indicator" style={{ backgroundColor: '#0891b2' }} />
                {isEn ? "High School Foundation" : "Nền tảng phổ thông (THPT)"}
              </button>
            </div>
          </div>

          {/* Main Dossier Content Layout */}
          <div className="dossier-layout">

            {/* Left Column: Milestones Stream */}
            <div className="milestones-sidebar">
              <div className="sidebar-header">
                <span>{isEn ? "CAREER TIMELINE" : "DANH SÁCH CỘT MỐC"}</span>
                <span className="count-badge">{filteredEducation.length}</span>
              </div>

              <div className="milestones-list">
                {filteredEducation.map((edu) => {
                  const isSelected = edu.id === selectedMilestoneId;
                  const cfg = CATEGORY_CONFIG[edu.branch] || CATEGORY_CONFIG['main'];
                  const IconComp = cfg.icon;

                  return (
                    <motion.div
                      key={edu.id}
                      layout
                      onClick={() => setSelectedMilestoneId(edu.id)}
                      className={`milestone-item-card ${isSelected ? 'selected' : ''}`}
                      style={{
                        borderColor: isSelected ? cfg.color : '#e2e8f0',
                        backgroundColor: isSelected ? '#ffffff' : '#f8fafc'
                      }}
                    >
                      {/* Left color bar indicator */}
                      <div 
                        className="active-indicator-bar" 
                        style={{ backgroundColor: cfg.color, opacity: isSelected ? 1 : 0 }} 
                      />

                      <div className="item-content">
                        <div className="item-top-row">
                          <span 
                            className="item-category-tag"
                            style={{ backgroundColor: cfg.lightBg, color: cfg.color, borderColor: cfg.border }}
                          >
                            <IconComp size={10} style={{ marginRight: '4px' }} />
                            {isEn ? cfg.labelEn : cfg.labelVi}
                          </span>

                          <span className="item-status-pill">
                            {edu.status === 'Current' 
                              ? (isEn ? 'Present' : 'Hiện tại') 
                              : (isEn ? 'Completed' : 'Hoàn thành')}
                          </span>
                        </div>

                        <h4 className="item-org-name">{edu.school}</h4>
                        <div className="item-role-title">{edu.degree}</div>

                        <div className="item-footer-row">
                          <span className="item-duration">
                            <FaCalendarAlt size={11} style={{ marginRight: '5px', color: '#64748b' }} />
                            {edu.duration}
                          </span>
                          {edu.gpa && (
                            <span className="item-gpa-badge">
                              {edu.gpa}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Executive Detail Dossier */}
            <div className="milestone-detail-view">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEdu?.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="detail-inner"
                >
                  {/* Detail Header */}
                  <div className="detail-header-card">
                    <div className="detail-meta-pills">
                      <span 
                        className="category-badge-large"
                        style={{ backgroundColor: activeCfg.lightBg, color: activeCfg.color, borderColor: activeCfg.border }}
                      >
                        <activeCfg.icon size={13} style={{ marginRight: '6px' }} />
                        {isEn ? activeCfg.labelEn : activeCfg.labelVi}
                      </span>

                      <span className="role-tag-pill">
                        {isEn ? activeCfg.roleTagEn : activeCfg.roleTagVi}
                      </span>
                    </div>

                    <h3 className="detail-org-heading">{activeEdu?.school}</h3>
                    <div className="detail-role-heading">{activeEdu?.degree}</div>

                    {/* Metadata strip */}
                    <div className="detail-info-strip">
                      <div className="info-cell">
                        <FaCalendarAlt className="info-icon" />
                        <div>
                          <div className="info-label">{isEn ? "Duration" : "Thời gian"}</div>
                          <div className="info-val">{activeEdu?.duration}</div>
                        </div>
                      </div>

                      <div className="info-cell">
                        <FaMapMarkerAlt className="info-icon" />
                        <div>
                          <div className="info-label">{isEn ? "Location" : "Địa điểm"}</div>
                          <div className="info-val">{isEn ? activeCfg.locationEn : activeCfg.locationVi}</div>
                        </div>
                      </div>

                      <div className="info-cell">
                        <FaUsers className="info-icon" />
                        <div>
                          <div className="info-label">{isEn ? "Status / Result" : "Kết quả / Đánh giá"}</div>
                          <div className="info-val" style={{ color: activeCfg.color, fontWeight: '600' }}>
                            {activeEdu?.gpa || (isEn ? "Verified" : "Đã xác thực")}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quantitative Impact & Key Metrics */}
                  {activeCfg.metrics && (
                    <div className="metrics-cards-row">
                      {activeCfg.metrics.map((m, i) => (
                        <div key={i} className="metric-box">
                          <div className="metric-title">{isEn ? m.labelEn : m.labelVi}</div>
                          <div className="metric-value">{m.val}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Key Contributions & Achievements */}
                  {activeEdu?.highlights && activeEdu.highlights.length > 0 && (
                    <div className="achievements-section">
                      <h4 className="section-title">
                        <FaCheckCircle style={{ color: activeCfg.color, marginRight: '8px' }} />
                        {isEn ? "Key Responsibilities & Measurable Impact" : "Trách Nhiệm Cốt Lõi & Thành Tựu Thực Tế"}
                      </h4>
                      <div className="highlights-list">
                        {activeEdu.highlights.map((item, idx) => (
                          <div key={idx} className="highlight-row">
                            <div className="check-bullet" style={{ color: activeCfg.color }}>
                              <FaCheckCircle size={12} />
                            </div>
                            <div className="highlight-text">{item}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Core Competencies & Tech Stack */}
                  {activeEdu?.techStack && activeEdu.techStack.length > 0 && (
                    <div className="competencies-section">
                      <h4 className="section-title">
                        {isEn ? "Core Competencies & Technologies" : "Năng Lực Chuyên Môn & Công Nghệ"}
                      </h4>
                      <div className="tags-flex">
                        {activeEdu.techStack.map((tech) => (
                          <span key={tech} className="skill-chip">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* CROSS-LINKING: Linked Products, Projects & Services */}
                  {activeLinks && activeLinks.length > 0 && (
                    <div className="linked-products-section">
                      <h4 className="section-title">
                        <FaRocket style={{ color: activeCfg.color, marginRight: '8px' }} />
                        {isEn ? "Related Products, Services & Live Projects" : "Sản Phẩm Thực Tế & Dịch Vụ Liên Quan"}
                      </h4>
                      <div className="linked-cards-grid">
                        {activeLinks.map((item, idx) => {
                          const CardInner = (
                            <div className="linked-card-inner">
                              {item.image && (
                                <div className="card-thumb-wrap">
                                  <img
                                    src={item.image}
                                    alt={isEn ? item.titleEn : item.titleVi}
                                    loading="lazy"
                                    className="card-thumb-img"
                                  />
                                  <span className="card-floating-badge" style={{ backgroundColor: item.bg, color: item.color }}>
                                    {isEn ? item.badgeEn : item.badgeVi}
                                  </span>
                                  {item.isExternal ? (
                                    <span className="card-floating-icon" title="External link">
                                      <FaExternalLinkAlt size={10} />
                                    </span>
                                  ) : (
                                    <span className="card-floating-icon">
                                      <FaArrowRight size={10} />
                                    </span>
                                  )}
                                </div>
                              )}
                              <div className="card-content-wrap">
                                {!item.image && (
                                  <div className="card-top">
                                    <span className="card-badge" style={{ backgroundColor: item.bg, color: item.color }}>
                                      {isEn ? item.badgeEn : item.badgeVi}
                                    </span>
                                    {item.isExternal ? (
                                      <FaExternalLinkAlt size={11} style={{ color: '#94a3b8' }} />
                                    ) : (
                                      <FaArrowRight size={11} style={{ color: '#94a3b8' }} />
                                    )}
                                  </div>
                                )}
                                <h5 className="card-title">{isEn ? item.titleEn : item.titleVi}</h5>
                                <p className="card-desc">{isEn ? item.descEn : item.descVi}</p>
                                <div className="card-action" style={{ color: item.color }}>
                                  <span>{isEn ? "Explore Now" : "Khám phá ngay"}</span>
                                  <FaArrowRight size={10} />
                                </div>
                              </div>
                            </div>
                          );

                          return item.isExternal ? (
                            <a
                              key={idx}
                              href={item.path}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="linked-product-card"
                            >
                              {CardInner}
                            </a>
                          ) : (
                            <Link
                              key={idx}
                              to={item.path}
                              className="linked-product-card"
                            >
                              {CardInner}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Executive Summary */}
                  {activeEdu?.description && (
                    <div className="executive-summary-card">
                      <div className="summary-title">
                        {isEn ? "Executive Overview" : "Đánh Giá & Tóm Tắt Tổng Quan"}
                      </div>
                      <div className="summary-content">
                        <Markdown>{activeEdu.description}</Markdown>
                      </div>
                    </div>
                  )}

                  {/* Step Navigation Controls */}
                  <div className="dossier-navigation">
                    <button
                      onClick={handlePrev}
                      disabled={activeIdx === 0}
                      className="step-btn"
                    >
                      <FaArrowLeft size={11} />
                      <span>{isEn ? "Previous Milestone" : "Cột mốc trước"}</span>
                    </button>

                    <span className="step-tracker">
                      {isEn ? "Milestone" : "Giai đoạn"} <strong>{activeIdx + 1}</strong> / {education.length}
                    </span>

                    <button
                      onClick={handleNext}
                      disabled={activeIdx === education.length - 1}
                      className="step-btn"
                    >
                      <span>{isEn ? "Next Milestone" : "Cột mốc tiếp theo"}</span>
                      <FaArrowRight size={11} />
                    </button>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>

      {/* Campus Memories Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ 
          backgroundColor: '#ffffff', 
          border: '1px solid #e2e8f0', 
          boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.05)', 
          borderRadius: '24px', 
          padding: '40px 32px' 
        }}
      >
        <p style={{ fontFamily: 'var(--font-sans, sans-serif)', fontWeight: '600', fontSize: '12px', letterSpacing: '0.6px', textTransform: 'uppercase', color: '#059669', marginBottom: '8px' }}>
          {t('education.memoriesLabel')}
        </p>
        <h2 style={{ fontSize: 'clamp(22px, 3vw, 36px)', fontWeight: '700', lineHeight: '1.2', letterSpacing: '-0.5px', color: '#0f172a', marginBottom: '24px' }}>
          {t('education.memoriesTitle')}
        </h2>
        <MemoryGallery />
      </motion.div>
    </div>
  );
};

export default Education;
