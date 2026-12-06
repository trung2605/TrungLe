import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  FaArrowRight,
  FaExternalLinkAlt,
  FaFolderOpen,
  FaCheckCircle,
} from 'react-icons/fa';
import {
  WordReveal,
  KenBurnsSlides,
  MagneticWrap,
  ScrollFlyIn,
  Tilt3DCard,
} from '../../animations/InteractiveEffects';

const FOUR_PILLARS = [
  {
    num: '01',
    nameVi: 'Khảo Sát As-Is / To-Be & Chuyển Đổi Số Thương Mại (Biensovip.com)',
    nameEn: 'As-Is / To-Be Discovery & Marketplace Transformation (Biensovip.com)',
    descVi: 'Chuẩn hóa 61 Atomic FRs, 57 Use Cases, 51 Business Rules, 86 sơ đồ Visual Paradigm, ERD 61 bảng PostgreSQL & nghiệm thu 2.980 ca kiểm thử (100% Pass).',
    descEn: '61 Atomic FRs, 57 Use Cases, 51 Business Rules, 86 Visual Paradigm UMLs, 61-table PostgreSQL ERD, <0.5s VietQR & 2,980 TCs (100% Pass).',
    peekImg: '/docs/images/biensovip_real_dashboard.png',
    highlights: [
      {
        titleVi: '61 Atomic FRs, 57 Use Cases, 51 BRs & Máy trạng thái 4-State FSM',
        titleEn: '61 Atomic FRs, 57 Use Cases, 51 BRs & 4-State Order FSM',
        textVi: 'Mô hình hóa vòng đời giao dịch biển số qua 4 trạng thái chuẩn xác với 86 sơ đồ Visual Paradigm & 61 UI Layouts, loại bỏ 100% lỗi đặt trùng.',
        textEn: 'Modeled full plate lifecycle across 4 FSM states with 86 Visual Paradigm UMLs & 61 UI layouts, eliminating double-booking on 1.1M+ VPA rows.',
      },
      {
        titleVi: 'ERD 61 Bảng PostgreSQL, VietQR <0.5s & 2.980 Test Cases (100% Pass)',
        titleEn: '61-Table PostgreSQL ERD, <0.5s VietQR & 2,980 Verified Test Cases',
        textVi: 'Thiết kế từ điển dữ liệu 61 bảng (<8ms GIN), đối soát VietQR webhook, RTM 1-to-1 và nghiệm thu 2.980 ca test (1.490 Unit + 1.490 UAT).',
        textEn: 'Designed a 61-table data dictionary (<8ms GIN), VietQR webhook settlement, 1-to-1 RTM, and 2,980 TCs (1,490 Unit + 1,490 UAT).',
      },
    ],
    cards: [
      {
        titleVi: 'Trung Tâm Quản Trị & Kho 26 Trang Thực Tế',
        titleEn: 'Live Admin Command Center & 26-Page Inventory',
        metaVi: '.NET 8 Clean Architecture · 61 Bảng PostgreSQL · Redis Lock',
        metaEn: '.NET 8 Clean Architecture · 61 PostgreSQL Tables · Redis Lock',
        textVi: 'Giao diện quản trị thực tế đã ghi nhận 150 biển bán thành công (tỷ lệ chốt 33.3%), 6.380+ lượt tìm kiếm và nhật ký kiểm toán SHA-256 bất biến.',
        textEn: 'Production admin dashboard tracking 150 sold plates (33.3% conversion), 6,380+ searches, and immutable SHA-256 audit logs.',
        slides: [
          '/docs/images/biensovip_real_dashboard.png',
          '/docs/images/biensovip_real_plates.png',
          '/docs/images/biensovip_real_audit.png',
        ],
      },
      {
        titleVi: 'Sàn Giao Dịch, Phong Thủy 4 Trụ & Cổng CTV',
        titleEn: 'Marketplace, 4-Pillar Numerology & Affiliate Portal',
        metaVi: 'React 19 · VietQR Webhook <0.5s · DeepSeek RAG 24/7',
        metaEn: 'React 19 · VietQR Webhook <0.5s · DeepSeek RAG 24/7',
        textVi: 'Khách hàng tra cứu hợp mệnh, so sánh 2–4 biển song song, xem video TikTok thực tế và đặt cọc VietQR tự động khớp lệnh sau 0.5 giây.',
        textEn: 'Buyers evaluate 4-pillar compatibility, compare 2-4 plates side by side, watch embedded TikTok clips, and settle deposits in 0.5s.',
        slides: [
          '/docs/images/biensovip_home_real.png',
          '/docs/images/biensovip_real_fengshui.png',
          '/docs/images/biensovip_real_ctv.png',
          '/docs/images/biensovip_real_comparison.png',
        ],
      },
    ],
    ctaPrimaryVi: 'Xem Hồ Sơ Dự Án #26',
    ctaPrimaryEn: 'View Case Study #26',
    ctaPrimaryUrl: '/projects/26',
    ctaSecondaryVi: 'Mở Trang Thật Biensovip.com ↗',
    ctaSecondaryEn: 'Visit Live Biensovip.com ↗',
    ctaSecondaryUrl: 'https://biensovip.com',
    driveUrl: 'https://drive.google.com/drive/u/0/folders/1Co2k-tGTlGEEEJ1jY04arhtNMuqyW4gu',
    driveLabelVi: 'Hồ sơ BA & FSM Google Drive',
    driveLabelEn: 'BA & FSM Google Drive',
  },
  {
    num: '02',
    nameVi: 'Đặc Tả 141 Atomic FRs SRS, BPMN 2.0 & 2.512 Ca UAT (BrandHub)',
    nameEn: '141-FR Atomic SRS, BPMN 2.0 & 2,512 UAT Cases (BrandHub)',
    descVi: '141 Atomic FRs, 141 UCs, 65 BRs, 150+ sơ đồ Visual Paradigm, Dual-DB (97 PG + 52 Mongo), 79 Mobile screens & 2.512 TCs (100% Vòng 3) + 320+ E2E.',
    descEn: '141 Atomic FRs, 141 UCs, 65 BRs, 150+ Visual Paradigm figures, Dual-DB (97 PG + 52 Mongo), 79 Mobile screens, 2,512 TCs (100% R3) + 320+ E2E.',
    peekImg: '/docs/images/DA-D19-01.png',
    highlights: [
      {
        titleVi: '141 Atomic FRs, 150+ VP UML & 2.512 Test Cases (16 Jira Sprints)',
        titleEn: '141 Atomic FRs, 150+ VP UMLs & 2,512 Test Cases (16 Jira Sprints)',
        textVi: 'Bóc tách quy trình 6 vai trò (Guest, Owner, Manager, Creator, Client, Admin), 97 PG + 52 MongoDB & 320+ file Playwright E2E.',
        textEn: 'Specified 6 roles (Guest, Owner, Manager, Creator, Client, Admin), Dual-DB 97 PG + 52 MongoDB & 320+ Playwright E2E files.',
      },
      {
        titleVi: '7 Microservices, RabbitMQ DLQ & Neo4j GraphRAG',
        titleEn: '7 Microservices, RabbitMQ DLQ & Neo4j GraphRAG',
        textVi: 'Tự động lên lịch và xuất bản đồng loạt lên 5 mạng xã hội (Facebook, TikTok, Instagram, Threads, Zalo) với cơ chế Exponential Backoff 0% rớt bài.',
        textEn: 'Schedules and dispatches content across 5 social networks with RabbitMQ Dead Letter Queue protection and GraphRAG brand voice.',
      },
    ],
    cards: [
      {
        titleVi: 'Command Center Đa Kênh & Trình Xuất Bản 5 MXH',
        titleEn: 'Multichannel Command Center & 5-Platform Publisher',
        metaVi: 'Java 21 Spring Boot 3 · Spring Cloud Gateway · OAuth2',
        metaEn: 'Java 21 Spring Boot 3 · Spring Cloud Gateway · OAuth2',
        textVi: 'Không gian làm việc hợp nhất cho Agency, Brand và Creator: soạn thảo 1 lần, tự động căn chỉnh định dạng và đăng đồng thời lên 5 nền tảng.',
        textEn: 'Unified workspace for Agencies, Brands, and Creators: author once, auto-format aspect ratios, and publish across 5 social channels.',
        slides: [
          '/docs/images/DA-D19-01.png',
          '/docs/images/DA-D19-03.png',
          '/docs/images/DA-D19-08.png',
          '/docs/images/DA-D19-09.png',
        ],
      },
      {
        titleVi: 'Pipeline AI GraphRAG & Giám Sát Hàng Đợi RabbitMQ',
        titleEn: 'Python FastAPI GraphRAG & RabbitMQ Telemetry',
        metaVi: 'Python FastAPI · Neo4j + ChromaDB · 320+ Playwright E2E',
        metaEn: 'Python FastAPI · Neo4j + ChromaDB · 320+ Playwright E2E',
        textVi: 'Sinh nội dung tự động bám sát Brand Guidelines bằng Llama 3 / Claude, phân quyền Multi-Tenant 4 cấp và theo dõi tiến độ hàng đợi thời gian thực.',
        textEn: 'Context-aware copywriting adhering to Brand Guidelines via Llama 3 / Claude, 4-tier multi-tenant isolation, and live queue telemetry.',
        slides: [
          '/docs/images/DA-D19-04.png',
          '/docs/images/DA-D19-05.png',
          '/docs/images/DA-D19-06.png',
          '/docs/images/DA-D19-12.png',
        ],
      },
    ],
    ctaPrimaryVi: 'Xem Hồ Sơ Dự Án #14',
    ctaPrimaryEn: 'View Case Study #14',
    ctaPrimaryUrl: '/projects/14',
    ctaSecondaryVi: 'Trải Nghiệm BrandHub.id.vn ↗',
    ctaSecondaryEn: 'Visit BrandHub.id.vn ↗',
    ctaSecondaryUrl: 'https://brandhub.id.vn',
    driveUrl: 'https://drive.google.com/drive/folders/1CjfeDVfT30N12sL61ZIaIECzalY8bJIY?usp=sharing',
    driveLabelVi: 'Kho SRS 141 FRs Google Drive',
    driveLabelEn: '141 FRs SRS Google Drive',
  },
  {
    num: '03',
    nameVi: 'Phân Tích Sản Phẩm EdTech (143 VP UML) & Nghiên Cứu ICTA 2026',
    nameEn: 'EdTech Product Analysis (143 VP UMLs) & ICTA 2026 Research',
    descVi: 'The MC Hub (116 Atomic FRs, 143 sơ đồ Visual Paradigm, 87 MC / 2.400+ phiên, 2.088 TCs) & ThreadLearn ICTA 2026 (benchmark 300 ca đạt 73,3%).',
    descEn: 'The MC Hub (116 Atomic FRs, 143 Visual Paradigm UMLs, 87 MCs / 2,400+ sessions, 2,088 TCs) & ICTA 2026 ThreadLearn (300-case benchmark at 73.3%).',
    peekImg: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579575/my-website/assets/projects/screenshots/01-landing.png',
    highlights: [
      {
        titleVi: 'The MC Hub: 116 Atomic FRs, 143 VP UML & 2.088 Test Cases',
        titleEn: 'The MC Hub: 116 Atomic FRs, 143 VP UMLs & 2,088 Test Cases',
        textVi: 'Chuẩn hóa 65 BRs, 51 MongoDB collections, 5 gói PayOS & ma trận 10 chỉ số âm học qua 101 bài luyện — 87 MC và 2.400+ lượt luyện tập.',
        textEn: 'Standardized 65 BRs, 51 MongoDB collections, 5 PayOS tiers & 10-metric acoustic rubric over 101 exercises — 87 MCs & 2,400+ sessions.',
      },
      {
        titleVi: 'ThreadLearn AI: Đồng tác giả bài báo quốc tế ICTA 2026',
        titleEn: 'ThreadLearn AI: ICTA 2026 International Paper Co-Author',
        textVi: 'Kho tri thức 2.050 tài liệu Hybrid RAG (BM25 + AST) & benchmark 300 ca trên 8 nhóm lỗi bất đồng bộ JS đạt 73,3% (vượt GPT-3.5 65,0%).',
        textEn: 'Structured a 2,050-doc BM25 + AST RAG corpus & 300-case benchmark across 8 JS defect types achieving 73.3% (vs GPT-3.5 65.0%).',
      },
    ],
    cards: [
      {
        titleVi: 'The MC Hub: Phòng Luyện Giọng AI & Chấm Điểm DSP',
        titleEn: 'The MC Hub: AI Voice Coaching & 10-Metric DSP Studio',
        metaVi: 'React 19 · Spring Boot 3.3 · 143 VP UMLs · 2,088 TCs',
        metaEn: 'React 19 · Spring Boot 3.3 · 143 VP UMLs · 2,088 TCs',
        textVi: '69 màn hình React 19, 47 Controllers, 51 MongoDB Collections và hệ thống bài tập thở bụng, đọc kịch bản teleprompter thời gian thực.',
        textEn: '69 React 19 screens, 47 Spring Boot controllers, 51 MongoDB collections, and real-time teleprompter acoustic diagnostics.',
        slides: [
          'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579575/my-website/assets/projects/screenshots/01-landing.png',
          'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579578/my-website/assets/projects/screenshots/01-dashboard-full.png',
        ],
      },
      {
        titleVi: 'ThreadLearn AI: Kiến Trúc AST RAG & Kết Quả Thực Nghiệm',
        titleEn: 'ThreadLearn AI: AST RAG Pipeline & Benchmark Results',
        metaVi: 'Qwen2.5-Coder 1.5B · QLoRA · BM25 + AST RAG · ICTA 2026',
        metaEn: 'Qwen2.5-Coder 1.5B · QLoRA · BM25 + AST RAG · ICTA 2026',
        textVi: 'Trích xuất đồ thị AST và mẫu Race-Condition trong JavaScript/Node.js, giảm độ trễ suy luận trên GPU cục bộ và đạt 73.3% độ chính xác.',
        textEn: 'AST graph extraction and race-condition pattern detector for JavaScript/Node.js, reaching 73.3% repair accuracy on local GPU.',
        slides: [
          'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579605/my-website/assets/projects/screenshots/slide_07_pipeline.png',
          'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579607/my-website/assets/projects/screenshots/slide_11_main_results.png',
        ],
      },
    ],
    ctaPrimaryVi: 'Xem Dự Án The MC Hub #11',
    ctaPrimaryEn: 'View The MC Hub #11',
    ctaPrimaryUrl: '/projects/11',
    ctaSecondaryVi: 'Đọc Bài Báo ThreadLearn AI →',
    ctaSecondaryEn: 'Read ThreadLearn Paper →',
    ctaSecondaryUrl: '/blog/threadlearn-javascript-concurrency-bugs',
  },
  {
    num: '04',
    nameVi: 'HR-Tech, Định Giá AI & Kiểm Thử Hệ Thống Quy Mô Lớn (8.872 TCs)',
    nameEn: 'HR-Tech, AI Matching & Large-Scale System UAT (8,872 TCs)',
    descVi: 'Job Finder (56 Atomic FRs, 81 VP UML, ERD 42 bảng PostgreSQL 16, AI CV–JD đạt P@5 = 89,6% & 1.292 TCs) nâng tổng hồ sơ kiểm thử lên 8.872 ca.',
    descEn: 'Job Finder (56 Atomic FRs, 81 VP UMLs, 42-table PG 16 ERD, AI matching at P@5 = 89.6% & 1,292 TCs), bringing total verified suite coverage to 8,872 TCs.',
    peekImg: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579568/my-website/assets/projects/screenshots/yfy17yiopbaz9vlzvv1m.png',
    highlights: [
      {
        titleVi: 'Job Finder: 56 Atomic FRs, 81 VP UML & Physical ERD 42 Bảng PG 16',
        titleEn: 'Job Finder: 56 Atomic FRs, 81 VP UMLs & 42-Table PostgreSQL 16 ERD',
        textVi: 'Đặc tả Zero-Manage Rule cho Candidate, Employer & Admin kèm Planguage NFRs, 65 mã thông báo, 56 UI Guides Full-HD & 3 Actor Screen Flows.',
        textEn: 'Zero-Manage Rule SRS across Candidate, Employer & Admin with Planguage NFRs, 65-code Message Catalog, 56 UI Guides & 3 Screen Flows.',
      },
      {
        titleVi: 'AI Khớp CV–JD (P@5 = 89,6%, NDCG@10 = 0,91) & Ma Trận RTM 6 Chiều',
        titleEn: 'AI CV–JD Matching (P@5 = 89.6%, NDCG@10 = 0.91) & 6-Way 1-to-1 RTM',
        textVi: 'Đo lường Gemini 1.5 Flash + Cosine Similarity đạt 0,0% ảo giác trong 1,2s/CV và nghiệm thu 1.292 Test Cases qua PayOS VIP Webhook.',
        textEn: 'Benchmarked Gemini 1.5 Flash + Cosine Similarity at 0.0% hallucination (1.2s/CV) and verified 1,292 test cases with PayOS VIP Webhooks.',
      },
    ],
    cards: [
      {
        titleVi: 'Job Finder Platform — Hệ Thống Tuyển Dụng & CV AI 3 Tác Nhân',
        titleEn: 'Job Finder Platform — 3-Actor Recruitment & AI CV Scoring',
        metaVi: '56 Atomic FRs · 81 VP UML · 42 PG 16 Tables · 1,292 TCs',
        metaEn: '56 Atomic FRs · 81 VP UML · 42 PG 16 Tables · 1,292 TCs',
        textVi: 'Ứng viên, Nhà tuyển dụng & Admin thao tác trên Spring Boot 3, Elasticsearch 8.x, trình tạo CV TipTap và cổng thanh toán PayOS Webhook.',
        textEn: 'Candidate, Employer & Admin workflows powered by Spring Boot 3, Elasticsearch 8.x, TipTap CV Builder, and HMAC-SHA256 PayOS Webhooks.',
        slides: [
          'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579568/my-website/assets/projects/screenshots/yfy17yiopbaz9vlzvv1m.png',
          'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783870959/my-website/assets/projects/screenshots/1-job-finder.png',
        ],
      },
      {
        titleVi: 'SynapForge BA & Delivery — 374 Atomic FRs & 8.872 Verified TCs',
        titleEn: 'SynapForge BA & Delivery — 374 Atomic FRs & 8,872 Verified TCs',
        metaVi: '460+ Visual Paradigm Diagrams · 1-to-1 RTM Traceability',
        metaEn: '460+ Visual Paradigm Diagrams · 1-to-1 RTM Traceability',
        textVi: 'Quy chuẩn Karl Wiegers 3rd Ed. áp dụng đồng bộ trên cả 5 Case Study chủ lực từ khảo sát As-Is/To-Be đến bàn giao sản phẩm thực tế.',
        textEn: 'Uniform Karl Wiegers 3rd Ed. specification governance across all 5 flagship case studies from As-Is/To-Be elicitation to UAT sign-off.',
        slides: [
          '/branding/preview-dich-vu-hero.png',
          '/branding/preview-dich-vu-redis.png',
        ],
      },
    ],
    ctaPrimaryVi: 'Xem Case Study Job Finder #1',
    ctaPrimaryEn: 'View Job Finder #1',
    ctaPrimaryUrl: '/projects/1',
    ctaSecondaryVi: 'Xem Cả 5 Case Study BA →',
    ctaSecondaryEn: 'View All 5 BA Case Studies →',
    ctaSecondaryUrl: '/projects',
  },
];

const REAL_LIFE_MOMENTS = [
  {
    id: 'hackathon-champion',
    shape: 'is-hole',
    badgeVi: 'GIẢI THƯỞNG & HỌC THUẬT • 2024 – 2026',
    badgeEn: 'HONORS & RESEARCH • 2024 – 2026',
    titleVi: 'Quán Quân Hackathon CV 2026 (SIT Singapore) & ICTA 2026',
    titleEn: 'SIT Singapore Hackathon Winner & ICTA 2026 Co-Author',
    whenVi: 'SIT Singapore × FPT Education · InnoCodeCamp Finalist',
    whenEn: 'SIT Singapore × FPT Education · InnoCodeCamp Finalist',
    descVi:
      'Giải Nhất Hackathon Computer Vision 2026 tại SIT Singapore, Đồng tác giả bài báo quốc tế ICTA 2026 và Đội trưởng Chung kết Toàn quốc InnoCodeCamp 2025.',
    descEn:
      '1st Place Winner at SIT Singapore Computer Vision Hackathon 2026, ICTA 2026 paper co-author, and InnoCodeCamp 2025 National Finalist.',
    photos: [
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1787394791/my-website/assets/Certificate/AI_Computer_Vision.png',
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962667/my-website/assets/activities/Dreamers_Innocode_Camp.png',
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962644/my-website/assets/Certificate/Event/DreamersResfres.png',
    ],
    ctaVi: 'Xem 5 Giải Thưởng & 12 Chứng Chỉ',
    ctaEn: 'View 5 Honors & 12 Certificates',
    link: '/achievements?tab=prizes',
  },
  {
    id: 'international-exchange',
    shape: 'is-arch',
    badgeVi: 'TRAO ĐỔI QUỐC TẾ & ĐẠI HỌC FPT',
    badgeEn: 'GLOBAL EXCHANGE & FPT UNIVERSITY',
    titleVi: 'Du Học Chuyển Tiếp Malaysia & Cử Nhân ĐH FPT',
    titleEn: 'Malaysia Study Abroad & FPT Software Engineering',
    whenVi: 'TAR UMT Kuala Lumpur · ĐH FPT (Tốt nghiệp 12/2026 · GPA 3.4/4.0)',
    whenEn: 'TAR UMT Kuala Lumpur · FPT University (Grad 12/2026 · GPA 3.4/4.0)',
    descVi:
      'Đại diện sinh viên trao đổi quốc tế tại TAR UMT Malaysia, thực tập tại FPT Software và sở hữu IELTS Academic 6.0.',
    descEn:
      'Selected for the international study abroad program at TAR UMT Malaysia, completed FPT Software OJT, and holds IELTS 6.0.',
    photos: [
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962693/my-website/assets/educationMemories/Malaysia_Memory.jpg',
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962692/my-website/assets/educationMemories/FPT_Memory_1.jpg',
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962695/my-website/assets/slider/SliderImg1.jpg',
    ],
    ctaVi: 'Xem Hành Trình Học Vấn',
    ctaEn: 'Explore Academic Journey',
    link: '/achievements?tab=education',
  },
  {
    id: 'leadership-community',
    shape: 'is-curve',
    badgeVi: 'LÃNH ĐẠO CỘNG ĐỒNG & SỰ KIỆN',
    badgeEn: 'COMMUNITY LEADERSHIP & PUBLIC SPEAKING',
    titleVi: 'MC 50+ Sự Kiện Lớn & Điều Phối The Dreamers',
    titleEn: 'Host of 50+ Major Events & The Dreamers Lead',
    whenVi: '600 – 1.000+ Khán giả · Trưởng ban Trọng tài AI & Robotics',
    whenEn: '600 – 1,000+ Audience · Head Referee AI & Robotics 2025',
    descVi:
      'Dẫn dắt hơn 50 hội thảo, gala (600–1.000+ người), Trưởng ban Trọng tài FPTU AI & Robotics và điều hành 30+ tình nguyện viên.',
    descEn:
      'Hosted 50+ conferences and galas (600–1,000+ attendees), Head Referee for FPTU AI & Robotics, and leads a 30+ member charity.',
    photos: [
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962672/my-website/assets/activities/Gala_HonTanDatViet.jpg',
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962685/my-website/assets/activities/AI_Robotics_Referee.jpg',
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962670/my-website/assets/activities/Dreamers_Charity_Fundraising.jpg',
    ],
    ctaVi: 'Xem 5 Hoạt Động Tiêu Biểu',
    ctaEn: 'View 5 Curated Activities',
    link: '/achievements?tab=activities',
  },
];

export const InteractiveDecodeShowcase = ({ isEn }) => {
  const prefersReducedMotion = useReducedMotion();

  // State for 4 Pillars Accordion + Floating Peek Lens
  const [openPillarIdx, setOpenPillarIdx] = useState(0);
  const peekLensRef = useRef(null);
  const [peekImg, setPeekImg] = useState(FOUR_PILLARS[0].peekImg);
  const [peekVisible, setPeekVisible] = useState(false);

  // Smooth cursor tracking for the floating circular photo peek lens
  useEffect(() => {
    if (prefersReducedMotion) return;
    const lens = peekLensRef.current;
    if (!lens) return;

    let targetX = -200;
    let targetY = -200;
    let currentX = -200;
    let currentY = -200;
    let rafId = null;

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      lens.style.left = `${currentX}px`;
      lens.style.top = `${currentY}px`;
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
    };
  }, [prefersReducedMotion]);

  return (
    <div>
      {/* ============================================================
          SECTION B: 4 INTERACTIVE PILLARS ACCORDION + PHOTO PEEK LENS
          (Modeled after giaimamanhai.vercel.app .themes + Il .slides)
         ============================================================ */}
      <section style={{ paddingBottom: '72px', position: 'relative' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '14px',
            marginBottom: '24px',
          }}
        >
          <div>
            <span className="notebook-boxed-label" style={{ marginBottom: '10px' }}>
              ❖ {isEn ? '4 BUSINESS ANALYSIS PILLARS' : '4 MẢNG NGHIỆP VỤ & HỒ SƠ ĐẶC TẢ BA'}
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(26px, 3.6vw, 42px)',
                fontWeight: 800,
                lineHeight: 1.15,
                color: 'var(--color-ink)',
                margin: '6px 0 0 0',
              }}
            >
              <WordReveal
                text={
                  isEn
                    ? 'Click Any Pillar to Inspect SRS Specs, Workflows & Live Proof'
                    : 'Bấm Vào Từng Mảng Để Xem Đặc Tả SRS, Quy Trình & Sản Phẩm Thật'
                }
              />
            </h2>
          </div>

          <span
            style={{
              fontFamily: 'var(--font-hand)',
              fontSize: '21px',
              fontWeight: 700,
              color: 'var(--color-ink-soft)',
            }}
          >
            {isEn
              ? 'hover to peek photo • click to expand gallery ↘'
              : 'rê chuột để soi ảnh thật • bấm để mở kho ảnh ↘'}
          </span>
        </div>

        {/* Floating Circular Photo Peek Lens (follows cursor on desktop) */}
        <div
          ref={peekLensRef}
          className={`theme-peek-lens ${peekVisible ? 'is-visible' : ''}`}
          aria-hidden="true"
        >
          <img src={peekImg} alt="" />
        </div>

        {/* 4 Accordion Rows */}
        <div
          style={{
            borderTop: '2px solid var(--color-border-strong)',
          }}
          onPointerLeave={() => setPeekVisible(false)}
        >
          {FOUR_PILLARS.map((pillar, idx) => {
            const isOpen = openPillarIdx === idx;
            return (
              <ScrollFlyIn
                key={pillar.num}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                distance={64}
                delay={idx * 0.06}
              >
                <div
                  className={`theme-accordion-item ${isOpen ? 'is-open' : ''}`}
                >
                  {/* Clickable Row Header */}
                  <div
                    className="theme-accordion-row"
                    data-cursor={isOpen ? (isEn ? 'Close' : 'Đóng') : (isEn ? 'Expand' : 'Mở xem')}
                    onPointerEnter={() => {
                      setPeekImg(pillar.peekImg);
                      setPeekVisible(true);
                    }}
                    onClick={() => setOpenPillarIdx(isOpen ? -1 : idx)}
                  >
                    {/* Left: Title + Desc + Giant Gradient Number */}
                    <div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: 'clamp(20px, 2.5vw, 28px)',
                          fontWeight: 800,
                          color: 'var(--color-ink)',
                          margin: '0 0 8px 0',
                          paddingRight: '56px',
                        }}
                      >
                        {isEn ? pillar.nameEn : pillar.nameVi}
                      </h3>
                      <p
                        style={{
                          fontSize: '14.5px',
                          lineHeight: 1.55,
                          color: 'var(--color-ink-soft)',
                          maxWidth: '42ch',
                          margin: 0,
                        }}
                      >
                        {isEn ? pillar.descEn : pillar.descVi}
                      </p>
                      <span className="theme-giant-num" aria-hidden="true">
                        {pillar.num}
                      </span>
                    </div>

                    {/* Right: 2 Staggered Ticket-Cutout Sub-Highlights + Rotating Plus Button */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                        gap: '20px',
                        paddingRight: '60px',
                        alignItems: 'start',
                      }}
                    >
                      {pillar.highlights.map((hl, hIdx) => (
                        <div
                          key={hIdx}
                          className="card-ticket-cutout"
                          style={{
                            '--ticket-bg': 'var(--color-card-bg)',
                            '--ticket-accent': hIdx === 0 ? '#F5C242' : '#A7E8BD',
                            '--ticket-notch-top': '52%',
                            marginTop: hIdx === 1 ? 'clamp(0px, 2.5vw, 28px)' : '0px',
                            padding: '16px 20px',
                          }}
                        >
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11px',
                              fontWeight: 800,
                              color: '#2563EB',
                              marginBottom: '4px',
                            }}
                          >
                            0{idx * 2 + hIdx + 1}.
                          </div>
                          <div
                            style={{
                              fontFamily: 'var(--font-heading)',
                              fontSize: '15.5px',
                              fontWeight: 800,
                              color: 'var(--color-ink)',
                              marginBottom: '6px',
                              lineHeight: 1.3,
                            }}
                          >
                            {isEn ? hl.titleEn : hl.titleVi}
                          </div>
                          <p
                            style={{
                              fontSize: '13.5px',
                              lineHeight: 1.5,
                              color: 'var(--color-ink-soft)',
                              margin: 0,
                            }}
                          >
                            {isEn ? hl.textEn : hl.textVi}
                          </p>
                        </div>
                      ))}
                    </div>

                    <span className="theme-plus-btn" aria-hidden="true">
                      +
                    </span>
                  </div>

                  {/* Expandable 28px-Rounded Showcase Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: 'hidden' }}
                        onPointerEnter={() => setPeekVisible(false)}
                      >
                        <div className="tp-rounded-drawer">
                          {pillar.cards.map((card, cIdx) => (
                            <div
                              key={cIdx}
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '12px',
                              }}
                            >
                              <KenBurnsSlides
                                images={card.slides}
                                alt={isEn ? card.titleEn : card.titleVi}
                                aspectRatio="16/10"
                                borderRadius="20px"
                                cursorLabel={isEn ? 'Slide Photo' : 'Đổi ảnh'}
                              />
                              <div
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '11px',
                                  fontWeight: 700,
                                  color: '#F5C242',
                                  letterSpacing: '0.04em',
                                }}
                              >
                                {isEn ? card.metaEn : card.metaVi}
                              </div>
                              <h4
                                style={{
                                  fontFamily: 'var(--font-heading)',
                                  fontSize: '18px',
                                  fontWeight: 800,
                                  color: '#FFFFFF',
                                  margin: 0,
                                  lineHeight: 1.3,
                                }}
                              >
                                {isEn ? card.titleEn : card.titleVi}
                              </h4>
                              <p
                                style={{
                                  fontSize: '13.5px',
                                  lineHeight: 1.55,
                                  color: '#D4D4D8',
                                  margin: 0,
                                }}
                              >
                                {isEn ? card.textEn : card.textVi}
                              </p>
                            </div>
                          ))}

                          {/* Right Column inside Drawer: Arch Dome Action Card (.tp-arch-callout) */}
                          <aside className="tp-arch-callout">
                            <div
                              style={{
                                width: '58px',
                                height: '58px',
                                borderRadius: '50%',
                                backgroundColor: '#18181B',
                                color: '#F5C242',
                                display: 'grid',
                                placeItems: 'center',
                                fontFamily: 'var(--font-pixel)',
                                fontSize: '22px',
                                fontWeight: 700,
                                border: '2px solid #18181B',
                                marginTop: '4px',
                              }}
                            >
                              #{pillar.num}
                            </div>

                            <div>
                              <div
                                style={{
                                  fontFamily: 'var(--font-heading)',
                                  fontSize: '17px',
                                  fontWeight: 800,
                                  color: '#18181B',
                                  marginBottom: '6px',
                                }}
                              >
                                {isEn ? 'Live Demo & BA Dossier' : 'Trải Nghiệm & Hồ Sơ BA'}
                              </div>
                              <p
                                style={{
                                  fontSize: '13px',
                                  lineHeight: 1.5,
                                  color: '#27272A',
                                  margin: 0,
                                }}
                              >
                                {isEn
                                  ? 'Inspect full architecture diagrams, atomic SRS requirements, and live production deployment.'
                                  : 'Xem trực tiếp kiến trúc hệ thống, tài liệu SRS nguyên tử và bản chạy thực tế.'}
                              </p>
                            </div>

                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                                width: '100%',
                              }}
                            >
                              <Link
                                to={pillar.ctaPrimaryUrl}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  gap: '8px',
                                  padding: '10px 16px',
                                  borderRadius: '999px',
                                  backgroundColor: '#18181B',
                                  color: '#FFFFFF',
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '11.5px',
                                  fontWeight: 700,
                                  textDecoration: 'none',
                                }}
                              >
                                <span>{isEn ? pillar.ctaPrimaryEn : pillar.ctaPrimaryVi}</span>
                                <FaArrowRight size={10} />
                              </Link>

                              {pillar.ctaSecondaryUrl.startsWith('http') ? (
                                <a
                                  href={pillar.ctaSecondaryUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '6px',
                                    padding: '9px 14px',
                                    borderRadius: '999px',
                                    backgroundColor: '#FAF8F3',
                                    color: '#18181B',
                                    border: '1.5px solid #18181B',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '11px',
                                    fontWeight: 700,
                                    textDecoration: 'none',
                                  }}
                                >
                                  <span>{isEn ? pillar.ctaSecondaryEn : pillar.ctaSecondaryVi}</span>
                                  <FaExternalLinkAlt size={10} />
                                </a>
                              ) : (
                                <Link
                                  to={pillar.ctaSecondaryUrl}
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '6px',
                                    padding: '9px 14px',
                                    borderRadius: '999px',
                                    backgroundColor: '#FAF8F3',
                                    color: '#18181B',
                                    border: '1.5px solid #18181B',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '11px',
                                    fontWeight: 700,
                                    textDecoration: 'none',
                                  }}
                                >
                                  <span>{isEn ? pillar.ctaSecondaryEn : pillar.ctaSecondaryVi}</span>
                                </Link>
                              )}

                              {pillar.driveUrl && (
                                <a
                                  href={pillar.driveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '6px',
                                    padding: '7px 12px',
                                    borderRadius: '999px',
                                    backgroundColor: '#A7E8BD',
                                    color: '#18181B',
                                    border: '1.5px solid #18181B',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '10.5px',
                                    fontWeight: 700,
                                    textDecoration: 'none',
                                  }}
                                >
                                  <FaFolderOpen size={11} />
                                  <span>{isEn ? pillar.driveLabelEn : pillar.driveLabelVi}</span>
                                </a>
                              )}
                            </div>
                          </aside>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollFlyIn>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          SECTION C: SCULPTED REAL-PHOTO MOMENTS GALLERY
          (Modeled after giaimamanhai.vercel.app .acts: hole, arch, curve)
         ============================================================ */}
      <section style={{ paddingBottom: '72px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '26px',
          }}
        >
          <div>
            <span className="notebook-boxed-label" style={{ marginBottom: '10px' }}>
              📸 {isEn ? 'AUTHENTIC MOMENTS & FIELDWORK' : 'HÌNH ẢNH THỰC TẾ & DẤU ẤN HÀNH TRÌNH'}
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(26px, 3.5vw, 40px)',
                fontWeight: 800,
                lineHeight: 1.15,
                color: 'var(--color-ink)',
                margin: '6px 0 0 0',
              }}
            >
              <WordReveal
                text={
                  isEn
                    ? 'Beyond the Code: Hackathons, Global Exchange & Stage'
                    : 'Phía Sau Những Dòng Code: Đấu Trường, Quốc Tế & Sân Khấu'
                }
              />
            </h2>
          </div>

          <MagneticWrap>
            <Link
              to="/achievements"
              className="btn-robin-dark"
              data-cursor={isEn ? 'All Proofs' : 'Xem tất cả'}
            >
              <span className="plus-box">★</span>
              <span>{isEn ? 'VIEW ALL ACHIEVEMENTS' : 'XEM TOÀN BỘ THÀNH TÍCH'}</span>
            </Link>
          </MagneticWrap>
        </div>

        <div className="act-sculpted-grid">
          {REAL_LIFE_MOMENTS.map((item, idx) => (
            <ScrollFlyIn
              key={item.id}
              direction={idx === 0 ? 'fan-left' : idx === 1 ? 'scale-pop' : 'fan-right'}
              distance={74}
              delay={idx * 0.12}
            >
              <Tilt3DCard maxTilt={5}>
                <article
                  className={`act-sculpted-card ${item.shape}`}
                  data-cursor={isEn ? 'Explore ↗' : 'Khám phá ↗'}
                >
                  {/* Top Photo Slideshow Layer */}
                  <div style={{ position: 'relative', width: '100%' }}>
                    <KenBurnsSlides
                      images={item.photos}
                      alt={isEn ? item.titleEn : item.titleVi}
                      aspectRatio="16/10"
                      borderRadius="0px"
                      intervalMs={3800 + idx * 500}
                      cursorLabel={isEn ? 'Switch Photo' : 'Xem ảnh thật'}
                    />
                  </div>

                  {/* Sculpted Rounded / Pill / Arch Content Card */}
                  <div className="act-sculpted-overlay">
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '3px 10px',
                        borderRadius: '999px',
                        backgroundColor: idx === 0 ? '#F5C242' : idx === 1 ? '#A7E8BD' : '#FCE7F3',
                        color: '#18181B',
                        border: '1.5px solid #18181B',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        fontWeight: 800,
                        marginBottom: '8px',
                      }}
                    >
                      <FaCheckCircle size={10} />
                      <span>{isEn ? item.badgeEn : item.badgeVi}</span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '19px',
                        fontWeight: 800,
                        lineHeight: 1.28,
                        color: '#18181B',
                        margin: '0 0 6px 0',
                      }}
                    >
                      {isEn ? item.titleEn : item.titleVi}
                    </h3>

                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11.5px',
                        fontWeight: 700,
                        color: '#D97706',
                        marginBottom: '8px',
                      }}
                    >
                      {isEn ? item.whenEn : item.whenVi}
                    </div>

                    <p
                      style={{
                        fontSize: '13.5px',
                        lineHeight: 1.52,
                        color: '#3F3F46',
                        margin: '0 0 14px 0',
                      }}
                    >
                      {isEn ? item.descEn : item.descVi}
                    </p>

                    <Link
                      to={item.link}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '7px',
                        padding: '8px 16px',
                        borderRadius: '999px',
                        backgroundColor: '#18181B',
                        color: '#FAF8F3',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: 700,
                        textDecoration: 'none',
                      }}
                    >
                      <span>{isEn ? item.ctaEn : item.ctaVi}</span>
                      <FaArrowRight size={10} />
                    </Link>
                  </div>
                </article>
              </Tilt3DCard>
            </ScrollFlyIn>
          ))}
        </div>
      </section>
    </div>
  );
};

export default InteractiveDecodeShowcase;
