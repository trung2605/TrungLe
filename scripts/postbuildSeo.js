/**
 * Post-build Static Route SEO Pre-renderer
 * Generates static HTML entry points for every core route, all 5 flagship BA case studies,
 * and all 8 curated engineering/BA blog posts so search engines, AI crawlers, and social
 * previewers receive exact route-specific metadata without waiting for client JS.
 */

const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://www.letritrung.id.vn';
const BUILD_DIR = path.join(__dirname, '..', 'build');
const BASE_HTML_PATH = path.join(BUILD_DIR, 'index.html');

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('[postbuildSeo] build/index.html not found. Skipping static route generation.');
  process.exit(0);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');

const STATIC_ROUTES = [
  {
    route: '/about',
    title: 'Giới Thiệu Lê Trí Trung — IT Business Analyst & Product Team Lead (ĐH FPT GPA 3.4/4.0)',
    description:
      'Hồ sơ xác thực về Lê Trí Trung (sinh ngày 26/05/2005): IT Business Analyst & Trưởng nhóm Sản phẩm tại SynapForge Solutions, Cử nhân Kỹ thuật Phần mềm ĐH FPT (Tốt nghiệp 12/2026, GPA 3.4/4.0), cựu học sinh THPT Phan Châu Trinh (GPA 9.2/10.0), Thực tập sinh FPT Software, Quán quân Hackathon tại SIT Singapore 2026, IELTS 6.0.',
  },
  {
    route: '/projects',
    title: '5 Case Study Nghiệp Vụ BA Chủ Lực — Biensovip, BrandHub, The MC Hub, Job Finder | Lê Trí Trung',
    description:
      '5 Case Study phân tích nghiệp vụ BA chủ lực của Lê Trí Trung: Biensovip.com (61 FRs, 86 VP UML, 2.980 TCs), BrandHub (141 FRs, 150+ UML, 2.512 TCs), The MC Hub (116 FRs, 143 UML, 2.088 TCs), Job Finder (56 FRs, 81 UML, 42 PG tables, 1.292 TCs) & ThreadLearn (ICTA 2026).',
  },
  {
    route: '/dich-vu',
    title: 'Lê Trí Trung & SynapForge Solutions — Dịch Vụ Thiết Kế Website, SaaS & Technical BA',
    description:
      'Nhóm 6 kỹ sư SynapForge Solutions do Lê Trí Trung điều phối trực tiếp: Thiết kế Website thương mại, sàn đấu giá real-time, đối soát VietQR <0.5s 0đ phí, AI Agent CSKH 24/7 và đặc tả nghiệp vụ BA/SRS chuẩn Karl Wiegers.',
  },
  {
    route: '/achievements',
    title: 'Thành Tích Lê Trí Trung — Quán Quân SIT Singapore 2026, ICTA 2026 & 12 Chứng Chỉ BA/PM/Dữ Liệu',
    description:
      'Hồ sơ học vấn và giải thưởng xác thực của Lê Trí Trung: Đại học FPT (Tốt nghiệp 12/2026, GPA 3.4/4.0), Du học chuyển tiếp TAR UMT Malaysia, Quán quân Hackathon CV 2026 (SIT Singapore), Đồng tác giả ICTA 2026, IELTS 6.0 và 12 chứng chỉ BA, PM & Dữ liệu xác thực.',
  },
  {
    route: '/blog',
    title: 'Blog Kỹ Thuật Lê Trí Trung — Clean Architecture, Technical BA (Karl Wiegers SRS) & AI',
    description:
      '8 bài viết phân tích thực chiến đúc kết từ dự án thật của Lê Trí Trung: Chuẩn hóa 374 Atomic FRs theo Karl Wiegers, tối ưu PostgreSQL GIN Index dưới 8ms trên Biensovip.com, RabbitMQ DLQ trên BrandHub và QLoRA LLM (ICTA 2026).',
  },
  {
    route: '/resume',
    title: 'CV IT Business Analyst Lê Trí Trung (PDF Anh/Việt) & Kho Hồ Sơ SRS / BPMN / UAT',
    description:
      'Xem trực tuyến và tải xuống bản PDF CV IT Business Analyst (Tiếng Việt & Tiếng Anh) chính thức của Lê Trí Trung kèm kho Google Drive mẫu SRS (374 FRs), 460+ sơ đồ VP UML/BPMN, ERD và 8.872 ca UAT.',
  },
  {
    route: '/contact',
    title: 'Liên Hệ Tuyển Dụng IT Business Analyst — Lê Trí Trung (TP.HCM & Đà Nẵng)',
    description:
      'Liên hệ trực tiếp Lê Trí Trung qua Hotline/Zalo (+84) 912 158 715 hoặc Email letritrung2605@gmail.com tại TP. Hồ Chí Minh & Đà Nẵng cho cơ hội tuyển dụng IT Business Analyst / Product Analyst hoặc hợp tác dự án.',
  },
  // 5 Flagship BA Case Studies
  {
    route: '/projects/26',
    title: 'Biensovip.com — Case Study IT BA: 61 FRs, 57 UCs, 86 VP UML & 2.980 TCs | Lê Trí Trung',
    description:
      'Case Study Biensovip.com do Lê Trí Trung giữ vai trò IT Business Analyst & Product Owner: 61 Atomic FRs, 57 Use Cases, 51 Business Rules, 86 sơ đồ Visual Paradigm, 61 bảng PostgreSQL (1,1M+ VPA), đối soát VietQR <0.5s và 2.980 Test Cases (100% Pass).',
  },
  {
    route: '/projects/14',
    title: 'BrandHub (brandhub.id.vn) — Case Study IT BA: 141 Atomic FRs, 150+ VP UML & 2.512 TCs | Lê Trí Trung',
    description:
      'Case Study BrandHub do Lê Trí Trung giữ vai trò Lead Business Analyst & QA/UAT Lead: 141 Atomic FRs, 141 Use Cases (UC-001–UC-141), 65 Business Rules, Dual-DB (97 PG 17 + 52 MongoDB 7), 79 màn hình di động và 2.512 Test Cases (100% R3 Pass) + 320+ E2E.',
  },
  {
    route: '/projects/11',
    title: 'The MC Hub — Nền Tảng Luyện Giọng AI 116 FRs, 143 VP UML & 2.088 TCs | Lê Trí Trung',
    description:
      'Case Study The MC Hub do Lê Trí Trung giữ vai trò Lead Business Analyst & Product Lead: 116 Atomic FRs, 65 Business Rules trên 9 phân hệ, 143 sơ đồ Visual Paradigm UML 2.5, 51 MongoDB Collections, 87 MC (2.400+ phiên) & 2.088 Test Cases.',
  },
  {
    route: '/projects/1',
    title: 'Job Finder — Nền Tảng Tuyển Dụng AI: 56 FRs, 81 VP UML, 42 Bảng PG & 1.292 TCs | Lê Trí Trung',
    description:
      'Nền tảng tuyển dụng Job Finder do Lê Trí Trung thiết kế: 56 Atomic FRs (Zero-Manage Rule), Planguage NFRs, 81 sơ đồ Visual Paradigm, ERD vật lý 42 bảng PostgreSQL 16, AI CV–JD (P@5=89,6%, NDCG@10=0,91) & RTM 6 chiều trên 1.292 Test Cases.',
  },
  {
    route: '/projects/24',
    title: 'ThreadLearn AI (ICTA 2026) — Benchmark 300 Ca Sửa Lỗi Bất Đồng Bộ JS (73,3%) | Lê Trí Trung',
    description:
      'Công trình nghiên cứu quốc tế ICTA 2026 của Lê Trí Trung: Kho tri thức 2.050 tài liệu Hybrid BM25 + AST RAG và benchmark định lượng 300 ca đạt tỷ lệ sửa lỗi 73,3% (vượt GPT-3.5 65,0%).',
  },
  // 8 Curated BA & Engineering Case Studies
  {
    route: '/blog/technical-ba-karl-wiegers-zero-manage-rule-visual-paradigm-automation',
    title: 'Chuẩn Hóa 374 Atomic FRs Theo Karl Wiegers & 460+ Sơ Đồ Visual Paradigm | Lê Trí Trung',
    description:
      'Kinh nghiệm thực chiến của Lê Trí Trung khi áp dụng chuẩn Karl Wiegers (Zero-Manage Rule, RTM, FSM) cho BrandHub (141 FRs), The MC Hub (116 FRs), Biensovip (61 FRs) và Job Finder (56 FRs).',
  },
  {
    route: '/blog/biensovip-solo-mvp-30-days-security-scope',
    title: 'Xây Dựng & Vận Hành MVP Sàn Biensovip.com Trong 30 Ngày: Phạm Vi, Bảo Mật & Redis Lock | Lê Trí Trung',
    description:
      'Cách cắt gọn phạm vi MVP 30 ngày từ khảo sát thực địa, chống đặt cọc trùng bằng khóa phân tán Redis 15 phút và thiết lập nhật ký kiểm toán SHA-256.',
  },
  {
    route: '/blog/biensovip-postgresql-vs-mongodb-multi-filter',
    title: 'Biensovip.com: Vì Sao Chọn PostgreSQL GIN Index (<8ms) Thay Vì MongoDB Cho 1,1M+ Biển Số? | Lê Trí Trung',
    description:
      'Phân tích quyết định kiến trúc CSDL trên Biensovip.com: Đảm bảo toàn vẹn giao dịch ACID cho đặt cọc VietQR và giảm độ trễ lọc đa tiêu chí từ 350ms xuống dưới 8ms.',
  },
  {
    route: '/blog/brandhub-resilient-rabbitmq-dead-letter-retry-architecture',
    title: 'Thiết Kế Hàng Đợi RabbitMQ Dead Letter Queue (DLQ) 0% Mất Tin Trên BrandHub | Lê Trí Trung',
    description:
      'Kiến trúc xuất bản bất đồng bộ lên 5 mạng xã hội với cơ chế Exponential Backoff Retry và Dead Letter Queue trên cụm microservices BrandHub.',
  },
  {
    route: '/blog/the-mc-hub-ai-speech-analysis-microservice',
    title: 'Xây Dựng Microservice Chấm Điểm Giọng Nói 10 Chỉ Số Âm Học (DSP + Whisper) Cho The MC Hub | Lê Trí Trung',
    description:
      'Kiến trúc tách rời Python FastAPI + Librosa + Faster-Whisper đo F0, HNR, Jitter, Shimmer, tốc độ nói và từ đệm cho 87 MC trên The MC Hub.',
  },
  {
    route: '/blog/job-finder-team-leadership-git-flow-jwt-security',
    title: 'Điều Phối Nhóm 6 Thành Viên Xây Dựng Job Finder: Git Flow, RBAC JWT & PayOS Webhook | Lê Trí Trung',
    description:
      'Cách chuẩn hóa 56 Atomic FRs, quy trình Pull Request và bảo mật xác thực JWT + OAuth2 cho nền tảng tuyển dụng 3 phân hệ Job Finder.',
  },
  {
    route: '/blog/fpt-software-internship-outsystems-lowcode-vs-highcode-architecture',
    title: 'Đúc Kết Kỳ Thực Tập FPT Software: Kiến Trúc 4-Layer OutSystems Đặt Cạnh Spring Boot & .NET | Lê Trí Trung',
    description:
      'Góc nhìn thực tế từ kỳ thực tập doanh nghiệp tại FPT Software về phân tầng kiến trúc 4-Layer, đối soát dữ liệu SQL và kiểm thử REST API.',
  },
  {
    route: '/blog/threadlearn-javascript-concurrency-bugs',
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

function buildRouteHtml(template, { route, title, description }) {
  const canonicalUrl = `${SITE_URL}${route}`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);

  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/>/,
    `<meta name="title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="vi-VN" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="vi-VN" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="en-US" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="en-US" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
    `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  return html;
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

fs.writeFileSync(path.join(BUILD_DIR, '404.html'), baseHtml, 'utf8');

console.log(`[postbuildSeo] Pre-rendered ${generatedCount} static SEO route HTML files + 404.html.`);
