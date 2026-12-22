/**
 * Post-build Static Route SEO Pre-renderer
 * Generates static HTML entry points for every core route, all 5 flagship BA case studies,
 * and all 8 curated engineering/BA blog posts so search engines, AI crawlers, and social
 * previewers receive exact route-specific canonical tags, JSON-LD, and semantic #root HTML
 * without waiting for client JS.
 */

const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://www.letritrung.id.vn';
const BUILD_DIR = path.join(__dirname, '..', 'build');
const BASE_HTML_PATH = path.join(BUILD_DIR, 'index.html');

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('[postbuildSeo] build/index.html not found. Skipping static route generation.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');

const STATIC_ROUTES = [
  {
    route: '/about',
    pageType: 'ProfilePage',
    breadcrumb: 'Giới Thiệu Lê Trí Trung',
    title: 'Giới Thiệu Lê Trí Trung — IT Business Analyst & Product Team Lead (ĐH FPT GPA 3.4/4.0)',
    description:
      'Hồ sơ xác thực về Lê Trí Trung (sinh ngày 26/05/2005): IT Business Analyst & Trưởng nhóm Sản phẩm tại SynapForge Solutions, đã tốt nghiệp Cử nhân Kỹ thuật Phần mềm ĐH FPT (12/2026, GPA 3.4/4.0), sẵn sàng full-time tại TP.HCM, cựu học sinh THPT Phan Châu Trinh (GPA 9.2/10.0), Thực tập sinh FPT Software, Quán quân Hackathon tại SIT Singapore 2026, IELTS 6.0.',
    facts: [
      'Vai trò hiện tại: IT Business Analyst & Trưởng nhóm Phát triển Sản phẩm tại SynapForge Solutions (synapforge.id.vn).',
      'Học vấn: Đã tốt nghiệp Cử nhân Kỹ thuật Phần mềm Đại học FPT (12/2026 · GPA 3.4/4.0), Du học chuyển tiếp TAR UMT Malaysia (12/2023), THPT Phan Châu Trinh Đà Nẵng (GPA 9.2/10.0).',
      'Kinh nghiệm doanh nghiệp: Thực tập sinh OJT tại FPT Software Đà Nẵng (SQL, Postman API, Agile/Scrum, OutSystems).',
      'Thành tích & Chứng chỉ: Quán quân Hackathon Computer Vision 2026 (SIT Singapore), Đồng tác giả ICTA 2026, IELTS Academic 6.0, 374 Atomic FRs SRS & 8.872 Test Cases.',
    ],
  },
  {
    route: '/projects',
    pageType: 'CollectionPage',
    breadcrumb: '5 Case Study Nghiệp Vụ BA Chủ Lực',
    title: '5 Case Study Nghiệp Vụ BA Chủ Lực — Biensovip, BrandHub, The MC Hub, Job Finder | Lê Trí Trung',
    description:
      '5 Case Study phân tích nghiệp vụ BA chủ lực của Lê Trí Trung: Biensovip.com (61 FRs, 86 VP UML, 2.980 TCs), BrandHub (141 FRs, 150+ UML, 2.512 TCs), The MC Hub (116 FRs, 143 UML, 2.088 TCs), Job Finder (56 FRs, 81 UML, 42 PG tables, 1.292 TCs) & ThreadLearn (ICTA 2026).',
    facts: [
      'Biensovip.com (/projects/26) — IT Business Analyst & Product Owner: 61 Atomic FRs, 57 UCs, 86 sơ đồ VP, 61 bảng PostgreSQL, 4-state FSM, VietQR <0.5s & 2.980 TCs.',
      'BrandHub (/projects/14) — Lead BA & QA/UAT Lead: 141 Atomic FRs, 141 UCs, 65 BRs, BPMN 2.0, 150+ sơ đồ VP, 97 PG + 52 Mongo, 79 màn hình Mobile & 2.512 TCs + 320+ E2E.',
      'The MC Hub (/projects/11) — Lead BA & Product Lead: 116 Atomic FRs, 143 sơ đồ VP UML 2.5, 51 MongoDB Collections, 87 MC (2.400+ phiên) & 2.088 TCs.',
      'Job Finder (/projects/1) & ThreadLearn AI (/projects/24): 56 FRs, 81 sơ đồ VP, 42 PG 16, P@5=89.6%, 1.292 TCs & công trình quốc tế ICTA 2026 (73.3%).',
    ],
  },
  {
    route: '/dich-vu',
    pageType: 'WebPage',
    breadcrumb: 'Dịch Vụ & Báo Giá SynapForge',
    title: 'Lê Trí Trung & SynapForge Solutions — Dịch Vụ Thiết Kế Website, SaaS & Technical BA',
    description:
      'Nhóm 6 kỹ sư SynapForge Solutions do Lê Trí Trung điều phối trực tiếp: Thiết kế Website thương mại, sàn đấu giá real-time, đối soát VietQR <0.5s 0đ phí, AI Agent CSKH 24/7 và đặc tả nghiệp vụ BA/SRS chuẩn Karl Wiegers.',
    facts: [
      'Phân tích nghiệp vụ & đặc tả BRD / SRS chuẩn Karl Wiegers (Zero-Manage Rule), BPMN 2.0 & Visual Paradigm UML/ERD.',
      'Thiết kế sàn giao dịch, website bán hàng, tích hợp cổng thanh toán tự động VietQR & PayOS Webhook (<0.5s).',
      'Xây dựng Chatbot AI RAG tra cứu tài liệu nội bộ 24/7, bàn giao 100% mã nguồn & quy trình UAT chặt chẽ.',
    ],
  },
  {
    route: '/achievements',
    pageType: 'CollectionPage',
    breadcrumb: 'Thành Tích & Chứng Chỉ',
    title: 'Thành Tích Lê Trí Trung — Quán Quân SIT Singapore 2026, ICTA 2026 & 12 Chứng Chỉ BA/PM/Dữ Liệu',
    description:
      'Hồ sơ học vấn và giải thưởng xác thực của Lê Trí Trung: Đại học FPT (Đã tốt nghiệp 12/2026, GPA 3.4/4.0), Du học chuyển tiếp TAR UMT Malaysia, Quán quân Hackathon CV 2026 (SIT Singapore), Đồng tác giả ICTA 2026, IELTS 6.0 và 12 chứng chỉ BA, PM & Dữ liệu xác thực.',
    facts: [
      'Giải Nhất (Winner) Hackathon Computer Vision 2026 tại Viện Công nghệ Singapore (SIT Singapore × FPT Education).',
      'Đồng tác giả Bài báo Khoa học Quốc tế ICTA 2026 (ThreadLearn AI Race-Condition Repair, 73.3%).',
      'Chứng chỉ Quốc tế: IELTS Academic 6.0 (IDP), FPT Software OJT, UC Irvine Project Management & Capstone, IBM Data Visualization, IBM AI Agents RAG, Politecnico di Milano / CertNexus Ethics of AI.',
    ],
  },
  {
    route: '/blog',
    pageType: 'CollectionPage',
    breadcrumb: 'Blog Kỹ Thuật & Nghiệp Vụ BA',
    title: 'Blog Kỹ Thuật Lê Trí Trung — Clean Architecture, Technical BA (Karl Wiegers SRS) & AI',
    description:
      '8 bài viết phân tích thực chiến đúc kết từ dự án thật của Lê Trí Trung: Chuẩn hóa 374 Atomic FRs theo Karl Wiegers, tối ưu PostgreSQL GIN Index dưới 8ms trên Biensovip.com, RabbitMQ DLQ trên BrandHub và QLoRA LLM (ICTA 2026).',
    facts: [
      'Chuẩn hóa 374 Atomic FRs & tự động hóa sơ đồ Visual Paradigm theo Karl Wiegers.',
      'Thiết kế CSDL PostgreSQL GIN Index <8ms (1,1M+ biển số) & khóa Redis 15 phút trên Biensovip.com.',
      'Hàng đợi RabbitMQ Dead Letter Queue 0% mất tin trên BrandHub & đánh giá DSP 10 chỉ số âm học trên The MC Hub.',
    ],
  },
  {
    route: '/resume',
    pageType: 'ProfilePage',
    breadcrumb: 'CV IT Business Analyst & Kho SRS',
    title: 'CV IT Business Analyst Lê Trí Trung (PDF Anh/Việt) & Kho Hồ Sơ SRS / BPMN / UAT',
    description:
      'Xem trực tuyến và tải xuống bản PDF CV IT Business Analyst (Tiếng Việt & Tiếng Anh) chính thức của Lê Trí Trung kèm kho Google Drive mẫu SRS (374 FRs), 460+ sơ đồ VP UML/BPMN, ERD và 8.872 ca UAT.',
    facts: [
      'Tải trực tiếp CV Tiếng Việt (/LeTriTrung_VI.pdf) và CV Tiếng Anh (/LeTriTrung_EN.pdf).',
      'Kho mẫu tài liệu thực tế trên Google Drive: Report 1–7 (SRS, Use Cases, Business Rules, Visual Paradigm, RTM & Test Cases) cho Biensovip.com & BrandHub.',
    ],
  },
  {
    route: '/contact',
    pageType: 'ContactPage',
    breadcrumb: 'Liên Hệ Lê Trí Trung',
    title: 'Liên Hệ Tuyển Dụng IT Business Analyst — Lê Trí Trung (TP.HCM & Đà Nẵng)',
    description:
      'Liên hệ trực tiếp Lê Trí Trung qua Hotline/Zalo (+84) 912 158 715 hoặc Email letritrung2605@gmail.com tại TP. Hồ Chí Minh & Đà Nẵng cho cơ hội tuyển dụng IT Business Analyst / Product Analyst hoặc hợp tác dự án.',
    facts: [
      'Email chính thức: letritrung2605@gmail.com · trungletri@synapforge.id.vn',
      'Điện thoại / Zalo: (+84) 912 158 715 · Khu vực: TP. Hồ Chí Minh & TP. Đà Nẵng.',
      'LinkedIn: https://www.linkedin.com/in/trungle2605/ · GitHub: https://github.com/trung2605',
    ],
  },
  // 5 Flagship BA Case Studies
  {
    route: '/projects/26',
    pageType: 'SoftwareApplication',
    breadcrumb: 'Biensovip.com — BA Case Study #26',
    title: 'Biensovip.com — Case Study IT BA: 61 FRs, 57 UCs, 86 VP UML & 2.980 TCs | Lê Trí Trung',
    description:
      'Case Study Biensovip.com do Lê Trí Trung giữ vai trò IT Business Analyst & Product Owner: 61 Atomic FRs, 57 Use Cases, 51 Business Rules, 86 sơ đồ Visual Paradigm, 61 bảng PostgreSQL (1,1M+ VPA), đối soát VietQR <0.5s và 2.980 Test Cases (100% Pass).',
    facts: [
      'Vai trò của Lê Trí Trung: IT Business Analyst & Product Owner (MVP bàn giao trong 30 ngày).',
      '61 Atomic FRs trên 10 phân hệ (0 vi phạm Zero-Manage Rule), 57 Use Cases, 51 Business Rules, 61 UI Screen Layouts & 3 Screen Flows.',
      '86 sơ đồ Visual Paradigm (.vpp) & ERD 61 bảng PostgreSQL (<8ms GIN Index trên 1,1M+ bản ghi VPA).',
      '4-state Order FSM, đối soát cọc VietQR Webhook <0.5s + Redis Lock 15 phút & 2.980 Test Cases (100% Pass, 1-to-1 RTM).',
    ],
  },
  {
    route: '/projects/14',
    pageType: 'SoftwareApplication',
    breadcrumb: 'BrandHub — BA Case Study #14',
    title: 'BrandHub (brandhub.id.vn) — Case Study IT BA: 141 Atomic FRs, 150+ VP UML & 2.512 TCs | Lê Trí Trung',
    description:
      'Case Study BrandHub do Lê Trí Trung giữ vai trò Lead Business Analyst & QA/UAT Lead: 141 Atomic FRs, 141 Use Cases (UC-001–UC-141), 65 Business Rules, Dual-DB (97 PG 17 + 52 MongoDB 7), 79 màn hình di động và 2.512 Test Cases (100% R3 Pass) + 320+ E2E.',
    facts: [
      'Vai trò của Lê Trí Trung: Lead Business Analyst & QA/UAT Lead (Nhóm 5 thành viên · 16 Jira Sprints · 525 man-days).',
      '141 Atomic FRs, 141 Use Cases (UC-001–UC-141), 65 Business Rules & 60 Messages trên 6 vai trò RBAC.',
      '150+ sơ đồ Visual Paradigm (9 Class + 141 Sequence), BPMN 2.0 duyệt 3 cấp & Dual-DB 97 PostgreSQL 17 + 52 MongoDB 7.',
      'Figma Prototype Web + 79 màn hình Mobile App & 2.512 Test Cases (100% Pass Vòng 3) + 320+ Playwright E2E.',
    ],
  },
  {
    route: '/projects/11',
    pageType: 'SoftwareApplication',
    breadcrumb: 'The MC Hub — BA Case Study #11',
    title: 'The MC Hub — Nền Tảng Luyện Giọng AI 116 FRs, 143 VP UML & 2.088 TCs | Lê Trí Trung',
    description:
      'Case Study The MC Hub do Lê Trí Trung giữ vai trò Lead Business Analyst & Product Lead: 116 Atomic FRs, 65 Business Rules trên 9 phân hệ, 143 sơ đồ Visual Paradigm UML 2.5, 51 MongoDB Collections, 87 MC (2.400+ phiên) & 2.088 Test Cases.',
    facts: [
      'Vai trò của Lê Trí Trung: Lead Business Analyst & Product Lead (Nhóm 6 thành viên).',
      'Khảo sát 50+ MC chuyên nghiệp để chuẩn hóa 116 Atomic FRs, 65 Business Rules, 60 Messages trên 9 phân hệ.',
      '143 sơ đồ Visual Paradigm UML 2.5, 116 UI Screen Layouts, 51 MongoDB Collections & 5 gói thuê bao PayOS.',
      'Đạt 87 MC đăng ký, 2.400+ phiên luyện tập qua 101 bài luyện giọng & nghiệm thu 2.088 Test Cases (100% Pass).',
    ],
  },
  {
    route: '/projects/1',
    pageType: 'SoftwareApplication',
    breadcrumb: 'Job Finder — BA Case Study #1',
    title: 'Job Finder — Nền Tảng Tuyển Dụng AI: 56 FRs, 81 VP UML, 42 Bảng PG & 1.292 TCs | Lê Trí Trung',
    description:
      'Nền tảng tuyển dụng Job Finder do Lê Trí Trung thiết kế: 56 Atomic FRs (Zero-Manage Rule), Planguage NFRs, 81 sơ đồ Visual Paradigm, ERD vật lý 42 bảng PostgreSQL 16, AI CV–JD (P@5=89,6%, NDCG@10=0,91) & RTM 6 chiều trên 1.292 Test Cases.',
    facts: [
      'Vai trò của Lê Trí Trung: IT Business Analyst & Backend Lead (Nhóm 6 thành viên · 3 tác nhân Candidate/Employer/Admin).',
      '56 Atomic FRs (Zero-Manage Rule), Planguage NFRs, bảng 65 mã thông báo & 56 UI Guides Full-HD + 3 Screen Flows.',
      '81 sơ đồ Visual Paradigm (10 Class, 56 Sequence, Physical ERD 42 bảng PostgreSQL 16) & PayOS VIP Webhook.',
      'AI CV–JD Matching (Gemini 1.5 Flash + Cosine Similarity) đạt P@5 = 89,6%, NDCG@10 = 0,91, 0,0% ảo giác & RTM 6 chiều trên 1.292 TCs.',
    ],
  },
  {
    route: '/projects/24',
    pageType: 'SoftwareApplication',
    breadcrumb: 'ThreadLearn AI — ICTA 2026',
    title: 'ThreadLearn AI (ICTA 2026) — Benchmark 300 Ca Sửa Lỗi Bất Đồng Bộ JS (73,3%) | Lê Trí Trung',
    description:
      'Công trình nghiên cứu quốc tế ICTA 2026 của Lê Trí Trung: Kho tri thức 2.050 tài liệu Hybrid BM25 + AST RAG và benchmark định lượng 300 ca đạt tỷ lệ sửa lỗi 73,3% (vượt GPT-3.5 65,0%).',
    facts: [
      'Vai trò của Lê Trí Trung: Research Analyst & Đồng tác giả bài báo khoa học quốc tế được chấp nhận tại ICTA 2026.',
      'Chuẩn hóa kho tri thức 2.050 tài liệu kỹ thuật cho pipeline Hybrid RAG (BM25 + phân tích AST bằng esprima).',
      'Thiết kế benchmark định lượng 300 ca trên 8 nhóm lỗi bất đồng bộ JavaScript, đạt 73,3% (vượt GPT-3.5-turbo 65,0%).',
    ],
  },
  // 8 Curated BA & Engineering Case Studies
  {
    route: '/blog/technical-ba-karl-wiegers-zero-manage-rule-visual-paradigm-automation',
    pageType: 'TechArticle',
    datePublished: '2026-11-06',
    dateModified: '2026-12-22',
    breadcrumb: 'Chuẩn Hóa 374 Atomic FRs Karl Wiegers',
    title: 'Chuẩn Hóa 374 Atomic FRs Theo Karl Wiegers & 460+ Sơ Đồ Visual Paradigm | Lê Trí Trung',
    description:
      'Kinh nghiệm thực chiến của Lê Trí Trung khi áp dụng chuẩn Karl Wiegers (Zero-Manage Rule, RTM, FSM) cho BrandHub (141 FRs), The MC Hub (116 FRs), Biensovip (61 FRs) và Job Finder (56 FRs).',
  },
  {
    route: '/blog/biensovip-solo-mvp-30-days-security-scope',
    pageType: 'TechArticle',
    datePublished: '2026-08-28',
    dateModified: '2026-12-22',
    breadcrumb: 'Biensovip.com MVP 30 Ngày & Redis Lock',
    title: 'Xây Dựng & Vận Hành MVP Sàn Biensovip.com Trong 30 Ngày: Phạm Vi, Bảo Mật & Redis Lock | Lê Trí Trung',
    description:
      'Cách cắt gọn phạm vi MVP 30 ngày từ khảo sát thực địa, chống đặt cọc trùng bằng khóa phân tán Redis 15 phút và thiết lập nhật ký kiểm toán SHA-256.',
  },
  {
    route: '/blog/biensovip-postgresql-vs-mongodb-multi-filter',
    pageType: 'TechArticle',
    datePublished: '2026-08-14',
    dateModified: '2026-12-22',
    breadcrumb: 'PostgreSQL GIN Index <8ms Trên Biensovip',
    title: 'Biensovip.com: Vì Sao Chọn PostgreSQL GIN Index (<8ms) Thay Vì MongoDB Cho 1,1M+ Biển Số? | Lê Trí Trung',
    description:
      'Phân tích quyết định kiến trúc CSDL trên Biensovip.com: Đảm bảo toàn vẹn giao dịch ACID cho đặt cọc VietQR và giảm độ trễ lọc đa tiêu chí từ 350ms xuống dưới 8ms.',
  },
  {
    route: '/blog/brandhub-resilient-rabbitmq-dead-letter-retry-architecture',
    pageType: 'TechArticle',
    datePublished: '2026-02-18',
    dateModified: '2026-12-22',
    breadcrumb: 'RabbitMQ DLQ Trên BrandHub',
    title: 'Thiết Kế Hàng Đợi RabbitMQ Dead Letter Queue (DLQ) 0% Mất Tin Trên BrandHub | Lê Trí Trung',
    description:
      'Kiến trúc xuất bản bất đồng bộ lên 5 mạng xã hội với cơ chế Exponential Backoff Retry và Dead Letter Queue trên cụm microservices BrandHub.',
  },
  {
    route: '/blog/the-mc-hub-ai-speech-analysis-microservice',
    pageType: 'TechArticle',
    datePublished: '2026-07-20',
    dateModified: '2026-12-22',
    breadcrumb: 'Microservice DSP Giọng Nói The MC Hub',
    title: 'Xây Dựng Microservice Chấm Điểm Giọng Nói 10 Chỉ Số Âm Học (DSP + Whisper) Cho The MC Hub | Lê Trí Trung',
    description:
      'Kiến trúc tách rời Python FastAPI + Librosa + Faster-Whisper đo F0, HNR, Jitter, Shimmer, tốc độ nói và từ đệm cho 87 MC trên The MC Hub.',
  },
  {
    route: '/blog/job-finder-team-leadership-git-flow-jwt-security',
    pageType: 'TechArticle',
    datePublished: '2025-11-14',
    dateModified: '2026-12-22',
    breadcrumb: 'Điều Phối Nhóm & Đặc Tả Job Finder',
    title: 'Điều Phối Nhóm 6 Thành Viên Xây Dựng Job Finder: Git Flow, RBAC JWT & PayOS Webhook | Lê Trí Trung',
    description:
      'Cách chuẩn hóa 56 Atomic FRs, quy trình Pull Request và bảo mật xác thực JWT + OAuth2 cho nền tảng tuyển dụng 3 phân hệ Job Finder.',
  },
  {
    route: '/blog/fpt-software-internship-outsystems-lowcode-vs-highcode-architecture',
    pageType: 'TechArticle',
    datePublished: '2026-01-20',
    dateModified: '2026-12-22',
    breadcrumb: 'Kinh Nghiệm Thực Tập FPT Software',
    title: 'Đúc Kết Kỳ Thực Tập FPT Software: Kiến Trúc 4-Layer OutSystems Đặt Cạnh Spring Boot & .NET | Lê Trí Trung',
    description:
      'Góc nhìn thực tế từ kỳ thực tập doanh nghiệp tại FPT Software về phân tầng kiến trúc 4-Layer, đối soát dữ liệu SQL và kiểm thử REST API.',
  },
  {
    route: '/blog/threadlearn-javascript-concurrency-bugs',
    pageType: 'TechArticle',
    datePublished: '2026-06-11',
    dateModified: '2026-12-22',
    breadcrumb: 'ThreadLearn ICTA 2026 Research',
    title: 'ThreadLearn (ICTA 2026): Tinh Chỉnh Qwen2.5-Coder 1.5B QLoRA Sửa Lỗi Race-Condition JS | Lê Trí Trung',
    description:
      'Chi tiết bài báo khoa học quốc tế ICTA 2026 do Lê Trí Trung đồng tác giả: Kết hợp BM25 AST RAG và mô hình 1.5B QLoRA đạt 73,3% độ chính xác khi vá lỗi bất đồng bộ JavaScript.',
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteJsonLd(item, canonicalUrl) {
  const itemListElement = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Lê Trí Trung — Trang Chủ',
      item: `${SITE_URL}/`,
    },
  ];

  if (item.route.startsWith('/projects/')) {
    itemListElement.push(
      {
        '@type': 'ListItem',
        position: 2,
        name: '5 Case Study Nghiệp Vụ BA Chủ Lực',
        item: `${SITE_URL}/projects`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: item.breadcrumb || item.title,
        item: canonicalUrl,
      }
    );
  } else if (item.route.startsWith('/blog/')) {
    itemListElement.push(
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog Kỹ Thuật & Nghiệp Vụ BA',
        item: `${SITE_URL}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: item.breadcrumb || item.title,
        item: canonicalUrl,
      }
    );
  } else {
    itemListElement.push({
      '@type': 'ListItem',
      position: 2,
      name: item.breadcrumb || item.title,
      item: canonicalUrl,
    });
  }

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement,
  };

  const entityNode = {
    '@type': item.pageType || 'WebPage',
    '@id': `${canonicalUrl}#page`,
    url: canonicalUrl,
    name: item.title,
    description: item.description,
    inLanguage: 'vi-VN',
    author: { '@id': `${SITE_URL}/#person` },
    mainEntity: { '@id': `${SITE_URL}/#person` },
  };

  if (item.pageType === 'SoftwareApplication') {
    entityNode.applicationCategory = 'BusinessApplication';
    entityNode.operatingSystem = 'Web';
    entityNode.image = `${SITE_URL}/og-image.png`;
  } else if (item.pageType === 'TechArticle') {
    entityNode.headline = item.title;
    entityNode.mainEntityOfPage = canonicalUrl;
    entityNode.publisher = { '@id': `${SITE_URL}/#organization` };
    entityNode.image = `${SITE_URL}/og-image.png`;
    if (item.datePublished) entityNode.datePublished = item.datePublished;
    if (item.dateModified) entityNode.dateModified = item.dateModified;
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [breadcrumb, entityNode],
  }).replace(/<\/script/gi, '<\\/script');
}

const RELATED_LINKS = {
  '/projects/26': [
    { href: '/blog/biensovip-solo-mvp-30-days-security-scope', label: 'MVP Biensovip.com 30 Ngày: Phạm Vi, Bảo Mật & Redis Lock' },
    { href: '/blog/biensovip-postgresql-vs-mongodb-multi-filter', label: 'Vì Sao Chọn PostgreSQL GIN Index (<8ms) Thay Vì MongoDB?' },
    { href: '/blog/technical-ba-karl-wiegers-zero-manage-rule-visual-paradigm-automation', label: 'Chuẩn Hóa 374 Atomic FRs Theo Karl Wiegers & 460+ VP UML' },
    { href: '/resume', label: 'Xem CV IT Business Analyst & Kho Tài Liệu SRS' },
  ],
  '/projects/14': [
    { href: '/blog/brandhub-resilient-rabbitmq-dead-letter-retry-architecture', label: 'Thiết Kế Hàng Đợi RabbitMQ DLQ 0% Mất Tin Trên BrandHub' },
    { href: '/blog/technical-ba-karl-wiegers-zero-manage-rule-visual-paradigm-automation', label: 'Chuẩn Hóa 374 Atomic FRs Theo Karl Wiegers & 460+ VP UML' },
    { href: '/projects/26', label: 'Case Study Biensovip.com (61 FRs, 86 VP UML, 2.980 TCs)' },
    { href: '/resume', label: 'Xem CV IT Business Analyst & Kho Tài Liệu SRS' },
  ],
  '/projects/11': [
    { href: '/blog/the-mc-hub-ai-speech-analysis-microservice', label: 'Microservice Chấm Điểm Giọng Nói 10 Chỉ Số (DSP + Whisper)' },
    { href: '/blog/technical-ba-karl-wiegers-zero-manage-rule-visual-paradigm-automation', label: 'Chuẩn Hóa 374 Atomic FRs Theo Karl Wiegers & 460+ VP UML' },
    { href: '/projects/1', label: 'Case Study Job Finder (56 FRs, 42 Bảng PG 16, 1.292 TCs)' },
  ],
  '/projects/1': [
    { href: '/blog/job-finder-team-leadership-git-flow-jwt-security', label: 'Điều Phối Nhóm 6 Thành Viên Job Finder: Git Flow & PayOS' },
    { href: '/blog/technical-ba-karl-wiegers-zero-manage-rule-visual-paradigm-automation', label: 'Chuẩn Hóa 374 Atomic FRs Theo Karl Wiegers & 460+ VP UML' },
    { href: '/projects/14', label: 'Case Study BrandHub (141 FRs, Dual-DB, 2.512 TCs)' },
  ],
  '/projects/24': [
    { href: '/blog/threadlearn-javascript-concurrency-bugs', label: 'ThreadLearn (ICTA 2026): Qwen2.5-Coder 1.5B QLoRA & Hybrid RAG' },
    { href: '/achievements', label: 'Học Vấn ĐH FPT, SIT Singapore 2026 & 12 Chứng Chỉ' },
  ],
};

const CASE_STUDY_METRICS = {
  '/projects/26': [
    ['Vai trò', 'IT Business Analyst & Product Owner'],
    ['Tài liệu SRS & UML', '61 Atomic FRs · 57 Use Cases · 51 BRs · 86 sơ đồ VP (.vpp)'],
    ['Cơ sở dữ liệu & Hiệu năng', '61 bảng PostgreSQL · GIN Index <8ms (1,1M+ bản ghi VPA)'],
    ['Kiểm thử nghiệm thu', '2.980 Test Cases (1.490 Unit + 1.490 System/UAT — 100% Pass)'],
  ],
  '/projects/14': [
    ['Vai trò', 'Lead Business Analyst & QA/UAT Lead (16 Jira Sprints)'],
    ['Tài liệu SRS & UML', '141 Atomic FRs · 141 UCs · 65 BRs · 150+ sơ đồ VP (.vpp)'],
    ['Cơ sở dữ liệu & Mobile', 'Dual-DB 97 PostgreSQL 17 + 52 MongoDB 7 · 79 màn hình Mobile'],
    ['Kiểm thử nghiệm thu', '2.512 Test Cases (100% Pass R3) + 320+ Playwright E2E'],
  ],
  '/projects/11': [
    ['Vai trò', 'Lead Business Analyst & Product Lead (Nhóm 6 người)'],
    ['Tài liệu SRS & UML', '116 Atomic FRs · 65 BRs · 143 sơ đồ VP UML 2.5'],
    ['Quy mô vận hành', '87 MC đăng ký · 2.400+ phiên luyện · 51 MongoDB Collections'],
    ['Kiểm thử nghiệm thu', '2.088 Unit & System/UAT Test Cases (100% Pass)'],
  ],
  '/projects/1': [
    ['Vai trò', 'IT Business Analyst & Backend Lead (Nhóm 6 người)'],
    ['Tài liệu SRS & UML', '56 Atomic FRs · Planguage NFRs · 81 sơ đồ VP (.vpp)'],
    ['CSDL & AI Benchmark', '42 bảng PostgreSQL 16 · AI CV–JD P@5=89,6%, NDCG@10=0,91'],
    ['Kiểm thử nghiệm thu', '1.292 Test Cases · Ma trận truy vết RTM 6 chiều 1-to-1'],
  ],
  '/projects/24': [
    ['Vai trò', 'Research Analyst & Đồng tác giả bài báo quốc tế ICTA 2026'],
    ['Kho tri thức Hybrid RAG', '2.050 tài liệu (BM25 + AST Identifier Extraction)'],
    ['Benchmark định lượng', '300 ca trên 8 nhóm lỗi bất đồng bộ JavaScript'],
    ['Kết quả thực nghiệm', 'Qwen2.5-Coder 1.5B QLoRA: 73,3% (vượt GPT-3.5 65,0%)'],
  ],
};

function buildRootHtml(item, canonicalUrl) {
  const factsHtml =
    Array.isArray(item.facts) && item.facts.length > 0
      ? `<ul>${item.facts.map((f) => `<li>${escapeText(f)}</li>`).join('')}</ul>`
      : '';

  const metricsRows = CASE_STUDY_METRICS[item.route];
  const metricsTableHtml = metricsRows
    ? `<section><h2>Chỉ Số Nghiệm Thu &amp; Bàn Giao Thực Tế</h2><table border="1" cellpadding="6" style="border-collapse:collapse;width:100%;margin:12px 0"><thead><tr><th>Hạng mục</th><th>Kết quả xác thực</th></tr></thead><tbody>${metricsRows
        .map(([k, v]) => `<tr><td><strong>${escapeText(k)}</strong></td><td>${escapeText(v)}</td></tr>`)
        .join('')}</tbody></table></section>`
    : '';

  const related =
    RELATED_LINKS[item.route] ||
    (item.route.startsWith('/blog/')
      ? [
          { href: '/projects', label: 'Xem 5 Case Study Nghiệp Vụ BA Chủ Lực' },
          { href: '/blog', label: 'Tất Cả 8 Bài Viết Nghiệp Vụ BA & Hệ Thống' },
          { href: '/resume', label: 'Tải CV IT Business Analyst (PDF Anh/Việt)' },
        ]
      : null);
  const relatedHtml = related
    ? `<section><h2>Tài Liệu &amp; Case Study Liên Quan</h2><ul>${related
        .map((r) => `<li><a href="${SITE_URL}${r.href}">${escapeText(r.label)}</a></li>`)
        .join('')}</ul></section>`
    : '';

  return `<div id="root"><main data-seo-prerender="true" style="max-width:1080px;margin:0 auto;padding:32px 20px;font-family:Inter,system-ui,sans-serif;color:#18181B;background:#FAF8F3;line-height:1.65"><header><p><a href="${SITE_URL}/">Lê Trí Trung (Le Tri Trung) — IT Business Analyst Portfolio</a> / <span>${escapeText(item.breadcrumb || item.route)}</span></p><h1>${escapeText(item.title)}</h1><p>${escapeText(item.description)}</p></header>${metricsTableHtml}${factsHtml}${relatedHtml}<nav aria-label="Điều hướng chính"><ul><li><a href="${SITE_URL}/">Trang Chủ Lê Trí Trung</a></li><li><a href="${SITE_URL}/about">Giới Thiệu &amp; Tiểu Sử</a></li><li><a href="${SITE_URL}/projects">5 Case Study BA Chủ Lực</a></li><li><a href="${SITE_URL}/achievements">Học Vấn, Giải Thưởng &amp; 12 Chứng Chỉ</a></li><li><a href="${SITE_URL}/resume">CV IT Business Analyst (PDF Anh/Việt)</a></li><li><a href="${SITE_URL}/blog">8 Bài Viết Nghiệp Vụ BA</a></li><li><a href="${SITE_URL}/dich-vu">Dịch Vụ Tư Vấn BA &amp; SaaS</a></li><li><a href="${SITE_URL}/contact">Liên Hệ: letritrung2605@gmail.com</a></li></ul></nav><footer><p>Tác giả: <strong>Lê Trí Trung</strong> (<a href="https://www.synapforge.id.vn/doi-ngu/le-tri-trung">SynapForge Solutions</a>) · Canonical: <a href="${canonicalUrl}">${canonicalUrl}</a></p></footer></main></div>`;
}

function buildRouteHtml(template, item) {
  const canonicalUrl = `${SITE_URL}${item.route}`;
  const safeTitle = escapeHtml(item.title);
  const safeDesc = escapeHtml(item.description);

  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="title" content="${safeTitle}"/>`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}"/>`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonicalUrl}"/>`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="vi-VN"\s+href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="vi-VN" href="${canonicalUrl}"/>`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en-US"\s+href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="en-US" href="${canonicalUrl}"/>`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}"/>`
  );
  const ogType = item.route.startsWith('/blog/')
    ? 'article'
    : item.route === '/about' || item.route === '/resume'
    ? 'profile'
    : 'website';

  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${ogType}"/>`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonicalUrl}"/>`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}"/>`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}"/>`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${canonicalUrl}"/>`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}"/>`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}"/>`
  );

  // Inject route-specific Breadcrumb + Entity JSON-LD before </head>
  const routeJsonLdRaw = buildRouteJsonLd(item, canonicalUrl);
  JSON.parse(routeJsonLdRaw); // Fail build if malformed JSON-LD
  const routeJsonLdScript = `<script id="route-prerender-jsonld" type="application/ld+json">${routeJsonLdRaw}</script>`;
  html = html.replace('</head>', `${routeJsonLdScript}</head>`);

  // Replace root pre-rendered HTML shell with route-specific semantic HTML
  html = html.replace(
    /<div id="root">[\s\S]*?<\/main><\/div>|<div id="root"><\/div>/,
    () => buildRootHtml(item, canonicalUrl)
  );

  // Verify assertions so broken canonicals, og:type, or empty roots can never ship silently
  if (!html.includes(`rel="canonical" href="${canonicalUrl}"`)) {
    throw new Error(`[postbuildSeo] Canonical assertion failed for ${canonicalUrl}`);
  }
  if (!html.includes(`property="og:type" content="${ogType}"`)) {
    throw new Error(`[postbuildSeo] og:type assertion failed for ${canonicalUrl}`);
  }
  if (!html.includes('data-seo-prerender="true"')) {
    throw new Error(`[postbuildSeo] Root pre-render HTML assertion failed for ${canonicalUrl}`);
  }

  return html;
}

if (!baseHtml.includes('data-seo-prerender="true"')) {
  throw new Error('[postbuildSeo] Root HTML assertion failed for build/index.html');
}

let generatedCount = 0;
for (const item of STATIC_ROUTES) {
  const relDir = item.route.replace(/^\/+/, '');
  const outDir = path.join(BUILD_DIR, relDir);
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, 'index.html');
  fs.writeFileSync(outFile, buildRouteHtml(baseHtml, item), 'utf8');
  generatedCount++;
}

// Build dedicated noindex 404.html (must NOT claim homepage canonical or index, follow)
let notFoundHtml = baseHtml
  .replace(/<title>[\s\S]*?<\/title>/, '<title>404 — Không Tìm Thấy Trang | Lê Trí Trung</title>')
  .replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    '<meta name="robots" content="noindex, nofollow"/>'
  )
  .replace(
    /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/,
    '<meta name="googlebot" content="noindex, nofollow"/>'
  )
  .replace(
    /<meta\s+name="bingbot"\s+content="[^"]*"\s*\/?>/,
    '<meta name="bingbot" content="noindex, nofollow"/>'
  )
  .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, '')
  .replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>/g, '');

fs.writeFileSync(path.join(BUILD_DIR, '404.html'), notFoundHtml, 'utf8');

console.log(`[postbuildSeo] Pre-rendered ${generatedCount} static SEO route HTML files + noindex 404.html (canonical, og:type, JSON-LD & #root assertions passed).`);
