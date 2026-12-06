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
    descVi: 'Biên soạn 57 Use Cases & 85 Business Rules, thiết kế ERD 61 bảng PostgreSQL, máy trạng thái 4-state FSM và nghiệm thu 2.772+ ca kiểm thử (MVP 30 ngày).',
    descEn: '57 Use Cases & 85 Business Rules, 61-table PostgreSQL ERD, 4-state Order FSM, <0.5s VietQR deposit flow, and 2,772+ verified test cases (30-day MVP).',
    peekImg: '/docs/images/biensovip_real_dashboard.png',
    highlights: [
      {
        titleVi: '57 Use Cases, 85 Business Rules & Máy trạng thái 4-State FSM',
        titleEn: '57 Use Cases, 85 Business Rules & 4-State Order FSM',
        textVi: 'Mô hình hóa vòng đời giao dịch biển số qua 4 trạng thái chuẩn xác (Kho Sẵn Có, Đấu Giá VPA, Giữ Cọc Redis 15p, Đã Bán) tránh 100% lỗi đặt trùng.',
        textEn: 'Modeled full plate order lifecycle across 4 FSM states with 15-min Redis locks, eliminating double-booking across 1.1M+ VPA auction records.',
      },
      {
        titleVi: 'ERD 61 Bảng PostgreSQL & Đặc Tả Đối Soát VietQR <0.5s',
        titleEn: '61-Table PostgreSQL ERD & <0.5s VietQR Reconciliation Spec',
        textVi: 'Thiết kế từ điển dữ liệu 61 bảng, quy tắc định giá từ lịch sử trúng đấu giá, luồng hoa hồng 14 CTV và nghiệm thu 2.772 ca test.',
        textEn: 'Designed a 61-table data dictionary, auction-backed valuation rules, 14-agent UTM commission ledger, and 2,772 test cases.',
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
    nameVi: 'Đặc Tả 141 Atomic FRs SRS, BPMN 2.0 & 2.500+ Ca UAT (BrandHub)',
    nameEn: '141-FR Atomic SRS, BPMN 2.0 & 2,500+ UAT Cases (BrandHub)',
    descVi: 'Phân tích 6 điểm nghẽn agency thành bộ SRS 141 chức năng nguyên tử, luồng duyệt 3 cấp BPMN 2.0, Figma 79 màn hình Mobile & 320+ file E2E.',
    descEn: 'Refined 6 agency workflow bottlenecks into a 141-FR Atomic SRS, 3-step BPMN 2.0 approvals, 79 Figma Mobile screens, and 320+ E2E suites.',
    peekImg: '/docs/images/DA-D19-01.png',
    highlights: [
      {
        titleVi: '109 Yêu cầu thô → 141 Atomic FRs & 2.500+ Test Cases',
        titleEn: '109 Raw Needs → 141 Atomic FRs & 2,500+ Test Cases',
        textVi: 'Bóc tách từ mẫu vận hành thật của agency truyền thông thành 141 chức năng nguyên tử trên 6 tác nhân, kiểm chứng bởi 320+ file Playwright E2E.',
        textEn: 'Refined from real media agency templates into 141 atomic functions across 6 actors, verified by 320+ Playwright E2E test files.',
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
    nameVi: 'Phân Tích Sản Phẩm EdTech (139 Sơ Đồ UML) & Nghiên Cứu ICTA 2026',
    nameEn: 'EdTech Product Analysis (139 UMLs) & ICTA 2026 Research',
    descVi: 'The MC Hub (116 Atomic FRs, 139 sơ đồ Visual Paradigm, 87 MCs tháng đầu) & Bài báo quốc tế ThreadLearn (phân tích 30 lỗi thực tế đạt 73,3%).',
    descEn: 'The MC Hub (116 Atomic FRs, 139 Visual Paradigm UMLs, 87 MCs month 1) & ICTA 2026 ThreadLearn paper (73.3% defect repair benchmark).',
    peekImg: 'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579575/my-website/assets/projects/screenshots/01-landing.png',
    highlights: [
      {
        titleVi: 'The MC Hub: 10 Chỉ số Âm học DSP & 116 Atomic FRs',
        titleEn: 'The MC Hub: 10-Metric Acoustic DSP & 116 Atomic FRs',
        textVi: 'Phân tích cao độ (F0), tốc độ nói, độ ngân, tỷ lệ ngập ngừng và phát âm tiếng Việt qua Whisper + Librosa; thu hút 87 MC và 20 gói trả phí tháng đầu.',
        textEn: 'Evaluates pitch contour, speaking rate, disfluency, and Vietnamese pronunciation via Whisper + Librosa; 87 MCs onboarded in month 1.',
      },
      {
        titleVi: 'ThreadLearn AI: Đồng tác giả bài báo quốc tế ICTA 2026',
        titleEn: 'ThreadLearn AI: ICTA 2026 International Paper Co-Author',
        textVi: 'Fine-tune mô hình Qwen2.5-Coder 1.5B bằng QLoRA kết hợp BM25 + AST RAG, đạt tỷ lệ sửa lỗi bất đồng bộ JavaScript 73.3% (vượt GPT-3.5 65.0%).',
        textEn: 'Fine-tuned Qwen2.5-Coder 1.5B with QLoRA and BM25 + AST RAG, achieving 73.3% fix rate on JS concurrency bugs (surpassing GPT-3.5).',
      },
    ],
    cards: [
      {
        titleVi: 'The MC Hub: Phòng Luyện Giọng AI & Chấm Điểm DSP',
        titleEn: 'The MC Hub: AI Voice Coaching & 10-Metric DSP Studio',
        metaVi: 'React 19 · Spring Boot 3.3 · Python FastAPI DSP · 139 UMLs',
        metaEn: 'React 19 · Spring Boot 3.3 · Python FastAPI DSP · 139 UMLs',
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
    nameVi: 'Phân Tích Nghiệp Vụ HR-Tech, EdTech & Báo Cáo Dữ Liệu Thời Gian Thực',
    nameEn: 'HR-Tech, EdTech & Real-Time Analytics Product Specifications',
    descVi: 'JobFinder (56 Atomic FRs, 33 bảng MySQL, PayOS VIP), FU_DOC_WEB EdTech và bảng điều khiển AdminTong 21 biểu đồ thống kê thời gian thực.',
    descEn: 'JobFinder (56 Atomic FRs, 33 MySQL tables, PayOS VIP), FU_DOC_WEB EdTech, and a 21-chart real-time analytics command center.',
    peekImg: '/docs/images/tiktok_live_3d.jpg',
    highlights: [
      {
        titleVi: '12 Game 3D Tương Tác TikTok Live & AdminTong 21 Biểu Đồ',
        titleEn: '12 Real-Time 3D TikTok Live Games & 21-Chart AdminTong',
        textVi: 'Kết nối TikTok Live WebSocket nhận quà tặng, bình luận để điều khiển nhân vật 3D thời gian thực (Cúng Chùa Online 3D, Cuộc Đua Kỳ Thú 3D).',
        textEn: 'Ingests live TikTok gift and comment streams via WebSockets to drive real-time 3D physics and a 21-chart ApexCharts analytics center.',
      },
      {
        titleVi: 'JobFinder AI (56 FRs), FU_DOC_WEB & SynapForge Portal',
        titleEn: 'JobFinder AI (56 FRs), FU_DOC_WEB & SynapForge Portal',
        textVi: 'Cổng tuyển dụng Elasticsearch 8.x & PayOS Webhook, nền tảng học liệu AI Đại học FPT và hệ thống ước lượng 13 module SaaS.',
        textEn: 'Elasticsearch 8.x recruitment with PayOS webhooks, FPT University AI study platform, and 13-module SaaS estimator.',
      },
    ],
    cards: [
      {
        titleVi: 'Hệ Sinh Thái 12 Game 3D TikTok Live Thời Gian Thực',
        titleEn: '12-Game Real-Time 3D TikTok Live Interactive Ecosystem',
        metaVi: 'Three.js / WebGL · Socket.IO · 193/193 Automated Tests',
        metaEn: 'Three.js / WebGL · Socket.IO · 193/193 Automated Tests',
        textVi: 'Tối ưu khung hình 9:16 mượt mà trên phiên live đông người xem, tích hợp bộ điều khiển AdminTong 21 biểu đồ doanh thu và kiểm thử tự động 100%.',
        textEn: 'Optimized 9:16 WebGL rendering for high-concurrency streams, backed by a 21-chart revenue dashboard and 193/193 passing tests.',
        slides: ['/docs/images/tiktok_live_3d.jpg'],
      },
      {
        titleVi: 'Báo Giá Thiết Kế Website & SaaS Trọn Gói Đà Nẵng',
        titleEn: 'Turnkey Web, E-Commerce & SaaS Engineering Studio',
        metaVi: 'SynapForge Studio · Hợp Đồng Ký Quỹ 40/60 · Bảo Hành 60 Ngày',
        metaEn: 'SynapForge Studio · 40/60 Escrow · 60-Day Warranty',
        textVi: 'Làm việc trực tiếp 1-1 cùng Lê Trí Trung và đội ngũ 5 kỹ sư FPT: bàn giao trọn gói mã nguồn, tích hợp VietQR 0đ phí và trợ lý AI.',
        textEn: 'Work directly 1-on-1 with Le Tri Trung and our 5 FPT engineers: full source-code handover, zero-fee VietQR, and custom AI agents.',
        slides: [
          '/branding/preview-dich-vu-hero.png',
          '/branding/preview-dich-vu-redis.png',
        ],
      },
    ],
    ctaPrimaryVi: 'Xem Dự Án TikTok 3D #30',
    ctaPrimaryEn: 'View TikTok 3D #30',
    ctaPrimaryUrl: '/projects/30',
    ctaSecondaryVi: 'Xem Báo Giá Dịch Vụ Web →',
    ctaSecondaryEn: 'Explore Web Services →',
    ctaSecondaryUrl: '/dich-vu',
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
    ctaVi: 'Xem 6 Giải Thưởng & 19+ Chứng Chỉ',
    ctaEn: 'View 6 Honors & 19+ Certificates',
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
    titleVi: 'MC 50+ Sự Kiện Lớn & Sáng Lập The Dreamers',
    titleEn: 'Host of 50+ Major Events & Founder of The Dreamers',
    whenVi: '600 – 1.000+ Khán giả · Trưởng ban Trọng tài AI & Robotics',
    whenEn: '600 – 1,000+ Audience · Head Referee AI & Robotics 2025',
    descVi:
      'Dẫn dắt hơn 50 hội thảo, gala (600–1.000+ người), Trưởng ban Trọng tài FPTU AI & Robotics và điều hành 30+ tình nguyện viên.',
    descEn:
      'Hosted 50+ conferences and galas (600–1,000+ attendees), Head Referee for FPTU AI & Robotics, and founded a 30+ member charity.',
    photos: [
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962672/my-website/assets/activities/Gala_HonTanDatViet.jpg',
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962685/my-website/assets/activities/AI_Robotics_Referee.jpg',
      'https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962670/my-website/assets/activities/Dreamers_Charity_Fundraising.jpg',
    ],
    ctaVi: 'Xem 8 Hoạt Động Tiêu Biểu',
    ctaEn: 'View 8 Curated Activities',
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
