/**
 * Post-build Static Route SEO Pre-renderer
 * Generates static HTML entry points for every core route, all 10 curated projects,
 * and all 11 engineering blog posts so search engines, AI crawlers, and social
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
    title: '10 Case Study Nghiệp Vụ BA & Hệ Thống Thực Tế — Biensovip, BrandHub, The MC Hub | Lê Trí Trung',
    description:
      '10 Case Study phân tích nghiệp vụ phần mềm chọn lọc của Lê Trí Trung: Biensovip.com (57 Use Cases, 4-state FSM, 61 bảng SQL), BrandHub (141 Atomic FRs, BPMN 2.0, 2.500+ ca UAT), The MC Hub (116 FRs, 139 sơ đồ UML) và Job Finder (56 FRs).',
  },
  {
    route: '/dich-vu',
    title: 'Lê Trí Trung & SynapForge Solutions — Dịch Vụ Thiết Kế Website, SaaS & Technical BA',
    description:
      'Nhóm 6 kỹ sư SynapForge Solutions do Lê Trí Trung điều phối trực tiếp: Thiết kế Website thương mại, sàn đấu giá real-time, đối soát VietQR <0.5s 0đ phí, AI Agent CSKH 24/7 và đặc tả nghiệp vụ BA/SRS chuẩn Karl Wiegers.',
  },
  {
    route: '/achievements',
    title: 'Thành Tích Lê Trí Trung — Quán Quân SIT Singapore 2026, ICTA 2026 & 19+ Chứng Chỉ Xác Thực',
    description:
      'Hồ sơ học vấn và giải thưởng xác thực của Lê Trí Trung: Đại học FPT (Tốt nghiệp 12/2026, GPA 3.4/4.0), Du học chuyển tiếp TAR UMT Malaysia, Quán quân Hackathon CV 2026 (SIT Singapore), Đồng tác giả ICTA 2026, IELTS 6.0 và 19+ chứng chỉ quốc tế chọn lọc.',
  },
  {
    route: '/blog',
    title: 'Blog Kỹ Thuật Lê Trí Trung — Clean Architecture, Technical BA (Karl Wiegers SRS) & AI',
    description:
      '11 bài viết chuyên sâu đúc kết từ dự án thật của Lê Trí Trung: Chuẩn hóa 370+ Atomic FRs theo Karl Wiegers, tối ưu PostgreSQL GIN Index dưới 8ms trên Biensovip.com, RabbitMQ DLQ trên BrandHub và QLoRA LLM (ICTA 2026).',
  },
  {
    route: '/resume',
    title: 'CV IT Business Analyst Lê Trí Trung (PDF Anh/Việt) & Kho Hồ Sơ SRS / BPMN / UAT',
    description:
      'Xem trực tuyến và tải xuống bản PDF CV IT Business Analyst (Tiếng Việt & Tiếng Anh) chính thức của Lê Trí Trung kèm kho Google Drive mẫu SRS (370+ FRs), BPMN 2.0, UML, ERD và UAT thực tế.',
  },
  {
    route: '/contact',
    title: 'Liên Hệ Tuyển Dụng IT Business Analyst — Lê Trí Trung (TP.HCM & Đà Nẵng)',
    description:
      'Liên hệ trực tiếp Lê Trí Trung qua Hotline/Zalo (+84) 912 158 715 hoặc Email letritrung2605@gmail.com tại TP. Hồ Chí Minh & Đà Nẵng cho cơ hội tuyển dụng IT Business Analyst / Product Analyst hoặc hợp tác dự án.',
  },
  // All 10 Curated Project Dossiers
  {
    route: '/projects/26',
    title: 'Biensovip.com — Case Study IT BA: 57 Use Cases, 4-State FSM & 61 Bảng SQL | Lê Trí Trung',
    description:
      'Case Study Biensovip.com do Lê Trí Trung giữ vai trò IT Business Analyst & Product Owner: Khảo sát MVP 30 ngày, 57 Use Cases & 51 Business Rules, máy trạng thái 4-state FSM, 61 bảng PostgreSQL (1,1M+ bản ghi VPA), đối soát VietQR <0.5s và 2.772+ ca kiểm thử.',
  },
  {
    route: '/projects/14',
    title: 'BrandHub (brandhub.id.vn) — Case Study IT BA: 141 Atomic FRs, BPMN 2.0 & 2.500+ UAT | Lê Trí Trung',
    description:
      'Case Study BrandHub do Lê Trí Trung giữ vai trò Lead Business Analyst & QA Lead: Chuẩn hóa 141 Atomic FRs theo Karl Wiegers, quy trình phê duyệt BPMN 2.0 đa kênh, 79 màn hình di động và 2.500+ kịch bản nghiệm thu UAT.',
  },
  {
    route: '/projects/24',
    title: 'ThreadLearn AI (ICTA 2026) — Sửa Lỗi Bất Đồng Bộ JavaScript Bằng QLoRA 1.5B | Lê Trí Trung',
    description:
      'Công trình nghiên cứu quốc tế ICTA 2026 của Lê Trí Trung: Ứng dụng Qwen2.5-Coder 1.5B QLoRA và Hybrid BM25 + AST RAG đạt tỷ lệ sửa lỗi đồng thời JavaScript 73,3% (vượt GPT-3.5 65,0%).',
  },
  {
    route: '/projects/11',
    title: 'The MC Hub — Nền Tảng Luyện Giọng AI 10-Metric Acoustic DSP & 116 FRs | Lê Trí Trung',
    description:
      'Case Study The MC Hub do Lê Trí Trung giữ vai trò Product Lead, Tech Lead & Lead BA: Thu hút 87 MC chuyên nghiệp trong tháng đầu, 10-Metric Acoustic DSP + Faster-Whisper, 116 Atomic FRs và 139 sơ đồ Visual Paradigm.',
  },
  {
    route: '/projects/1',
    title: 'Job Finder AI — Nền Tảng Tuyển Dụng AI 3 Phân Hệ & 56 Atomic FRs | Lê Trí Trung',
    description:
      'Nền tảng tuyển dụng Job Finder do Lê Trí Trung thiết kế kiến trúc Backend & đặc tả 56 Atomic FRs (Spring Boot 3, Elasticsearch 8.x, PayOS Webhook, FastAPI BERT/Gemini matching).',
  },
  {
    route: '/projects/30',
    title: 'Hệ Sinh Thái 12 Game 3D Tương Tác TikTok Live Thời Gian Thực | Lê Trí Trung',
    description:
      'Hệ sinh thái 12 game 3D dọc 9:16 tương tác TikTok Live thời gian thực điều khiển qua AdminTong (21 biểu đồ ApexCharts), vượt qua 193/193 bài kiểm thử tự động.',
  },
  {
    route: '/projects/18',
    title: 'FU_DOC_WEB — Nền Tảng Học Liệu Số, Marketplace & Ôn Thi AI Đại Học FPT | Lê Trí Trung',
    description:
      'Nền tảng học liệu số, Course Marketplace, Flashcards và AI Study Tutor cho sinh viên Đại học FPT (Spring Boot 3 + MongoDB + JWT + Node.js Seeder + React 18 TypeScript).',
  },
  {
    route: '/projects/31',
    title: 'SynapForge Solutions Portal & Kiến Trúc Nền Tảng Phim AI | Lê Trí Trung',
    description:
      'Cổng giải pháp phần mềm SynapForge Solutions (synapforge.id.vn): Công cụ ước lượng phạm vi 13 module SaaS và đặc tả 8 Sprint cho nền tảng sản xuất phim AI (FFmpeg HLS).',
  },
  {
    route: '/projects/13',
    title: 'AgriLink — Sàn Giao Dịch Nông Sản B2B Đa Nền Tảng (Web & Mobile) | Lê Trí Trung',
    description:
      'Sàn thương mại nông sản kết nối nông hộ và doanh nghiệp thu mua trên Web (Next.js + Mapbox + NestJS) và Mobile (Flutter + JWT).',
  },
  {
    route: '/projects/3',
    title: 'Tổ Chức Thiện Nguyện The Dreamers & Cổng Vận Hành Cộng Đồng | Lê Trí Trung',
    description:
      'Tổ chức thiện nguyện sinh viên hơn 30 tình nguyện viên do Lê Trí Trung sáng lập, dạy miễn phí Tin học, Toán, Tiếng Anh cho trẻ em mồ côi kèm hệ thống web quản lý minh bạch.',
  },
  // All 11 Verified Blog Posts
  {
    route: '/blog/technical-ba-karl-wiegers-zero-manage-rule-visual-paradigm-automation',
    title: 'Chuẩn Hóa 370+ Atomic FRs Theo Karl Wiegers & Tự Động Hóa Sơ Đồ Visual Paradigm | Lê Trí Trung',
    description:
      'Kinh nghiệm thực chiến của Lê Trí Trung khi áp dụng chuẩn Karl Wiegers (Zero-Manage Rule, RTM, FSM) cho BrandHub (141 FRs), The MC Hub (116 FRs), Biensovip (57 Use Cases) và Job Finder (56 FRs).',
  },
  {
    route: '/blog/biensovip-postgresql-vs-mongodb-multi-filter',
    title: 'Biensovip.com: Vì Sao Chọn PostgreSQL GIN Index (<8ms) Thay Vì MongoDB Cho 1,1M+ Biển Số? | Lê Trí Trung',
    description:
      'Phân tích quyết định kiến trúc CSDL trên Biensovip.com: Đảm bảo toàn vẹn giao dịch ACID cho đặt cọc VietQR và giảm độ trễ lọc đa tiêu chí từ 350ms xuống dưới 8ms.',
  },
  {
    route: '/blog/biensovip-solo-mvp-30-days-security-scope',
    title: 'Xây Dựng & Vận Hành MVP Sàn Biensovip.com Trong 30 Ngày: Phạm Vi, Bảo Mật & Redis Lock | Lê Trí Trung',
    description:
      'Cách cắt gọn phạm vi MVP 30 ngày từ khảo sát thực địa, chống đặt cọc trùng bằng khóa phân tán Redis 15 phút và thiết lập nhật ký kiểm toán SHA-256.',
  },
  {
    route: '/blog/brandhub-resilient-rabbitmq-dead-letter-retry-architecture',
    title: 'Thiết Kế Hàng Đợi RabbitMQ Dead Letter Queue (DLQ) 0% Mất Tin Trên BrandHub | Lê Trí Trung',
    description:
      'Kiến trúc xuất bản bất đồng bộ lên 5 mạng xã hội với cơ chế Exponential Backoff Retry và Dead Letter Queue trên cụm microservices BrandHub.',
  },
  {
    route: '/blog/threadlearn-javascript-concurrency-bugs',
    title: 'ThreadLearn (ICTA 2026): Tinh Chỉnh Qwen2.5-Coder 1.5B QLoRA Sửa Lỗi Race-Condition JS | Lê Trí Trung',
    description:
      'Chi tiết bài báo khoa học quốc tế ICTA 2026 do Lê Trí Trung đồng tác giả: Kết hợp BM25 AST RAG và mô hình 1.5B QLoRA đạt 73,3% độ chính xác khi vá lỗi bất đồng bộ JavaScript.',
  },
  {
    route: '/blog/the-mc-hub-ai-speech-analysis-microservice',
    title: 'Xây Dựng Microservice Chấm Điểm Giọng Nói 10 Chỉ Số Âm Học (DSP + Whisper) Cho The MC Hub | Lê Trí Trung',
    description:
      'Kiến trúc tách rời Python FastAPI + Librosa + Faster-Whisper đo F0, HNR, Jitter, Shimmer, tốc độ nói và từ đệm cho 87 MC trên The MC Hub.',
  },
  {
    route: '/blog/the-mc-hub-high-concurrency-java21-virtual-threads',
    title: 'Tối Ưu Chịu Tải Cao Với Java 21 Virtual Threads Trên Backend The MC Hub | Lê Trí Trung',
    description:
      'Ứng dụng Java 21 Project Loom Virtual Threads trên Spring Boot 3.3 xử lý đồng thời các luồng tải file âm thanh và gọi AI microservice không nghẽn thread pool.',
  },
  {
    route: '/blog/hackathon-first-prize-computer-vision-edge-optimization',
    title: 'Hậu Trường Giải Nhất Hackathon Computer Vision 2026 (SIT Singapore × FPT) | Lê Trí Trung',
    description:
      'Chiến lược tiền xử lý dữ liệu, tối ưu tốc độ suy luận thị giác máy tính và phối hợp nhóm giúp giành Giải Nhất tại Hackathon Computer Vision 2026.',
  },
  {
    route: '/blog/fpt-software-internship-outsystems-lowcode-vs-highcode-architecture',
    title: 'Đúc Kết Kỳ Thực Tập FPT Software: Kiến Trúc 4-Layer OutSystems Đặt Cạnh Spring Boot & .NET | Lê Trí Trung',
    description:
      'Góc nhìn thực tế từ kỳ thực tập doanh nghiệp tại FPT Software về phân tầng kiến trúc 4-Layer, đối soát dữ liệu SQL và kiểm thử REST API.',
  },
  {
    route: '/blog/job-finder-team-leadership-git-flow-jwt-security',
    title: 'Điều Phối Nhóm 6 Thành Viên Xây Dựng Job Finder: Git Flow, RBAC JWT & PayOS Webhook | Lê Trí Trung',
    description:
      'Cách chuẩn hóa 56 Atomic FRs, quy trình Pull Request và bảo mật xác thực JWT + OAuth2 cho nền tảng tuyển dụng 3 phân hệ Job Finder.',
  },
  {
    route: '/blog/the-dreamers-engineering-transparency-non-profit-platforms',
    title: 'Số Hóa Vận Hành & Minh Bạch Tài Chính Cho Tổ Chức Thiện Nguyện The Dreamers | Lê Trí Trung',
    description:
      'Bài học quản trị hơn 30 tình nguyện viên suốt nhiều học kỳ và xây dựng cổng quản lý hoạt động cộng đồng bằng Java Spring Boot + React.',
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
