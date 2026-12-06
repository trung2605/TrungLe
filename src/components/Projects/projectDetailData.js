import { 
  FaSearch, 
  FaQrcode, 
  FaEnvelope, 
  FaBell, 
  FaShareAlt, 
  FaBalanceScale, 
  FaUsers 
} from 'react-icons/fa';

export const STATUS_COLORS = {
  'Active':         { bg: '#c8e6cd', color: '#000000' },
  'In Development': { bg: '#dceeb1', color: '#000000' },
  'Completed':      { bg: '#e6e6e6', color: '#000000' },
};

export const STATUS_KEY = { 
  'Active': 'active', 
  'In Development': 'inDevelopment', 
  'Completed': 'completed' 
};

export const BLOCK_COLORS = ['#dceeb1', '#c5b0f4', '#f4ecd6', '#c8e6cd', '#efd4d4', '#f3c9b6'];

export const PROJECT_MILESTONE_MAP = {
  26: {
    milestoneId: 1,
    titleVi: "SynapForge Solutions (Biensovip.com)",
    titleEn: "SynapForge Solutions (Biensovip.com)",
    roleVi: "Lead Business Analyst & Product Lead",
    roleEn: "Lead Business Analyst & Product Lead",
    color: "#059669",
    bg: "#ecfdf5",
    border: "#a7f3d0"
  },
  14: {
    milestoneId: 1,
    titleVi: "SynapForge Solutions (BrandHub SaaS)",
    titleEn: "SynapForge Solutions (BrandHub SaaS)",
    roleVi: "IT Business Analyst & QA/UAT Lead (Nhóm 5 thành viên)",
    roleEn: "IT Business Analyst & QA/UAT Lead (Team of 5)",
    color: "#6366f1",
    bg: "#eef2ff",
    border: "#c7d2fe"
  },
  24: {
    milestoneId: 3,
    titleVi: "Đại học FPT (ThreadLearn · ICTA 2026)",
    titleEn: "FPT University (ThreadLearn · ICTA 2026)",
    roleVi: "Research Analyst & Đồng tác giả ICTA 2026",
    roleEn: "Research Analyst & ICTA 2026 Co-Author",
    color: "#7c3aed",
    bg: "#faf5ff",
    border: "#ddd6fe"
  },
  11: {
    milestoneId: 1,
    titleVi: "SynapForge Solutions (The MC Hub)",
    titleEn: "SynapForge Solutions (The MC Hub)",
    roleVi: "Product Business Analyst & Team Lead (Nhóm 6 thành viên)",
    roleEn: "Product Business Analyst & Team Lead (Team of 6)",
    color: "#7c3aed",
    bg: "#faf5ff",
    border: "#ddd6fe"
  },
  1: {
    milestoneId: 3,
    titleVi: "Đại học FPT (JobFinder Platform)",
    titleEn: "FPT University (JobFinder Platform)",
    roleVi: "Business Analyst & Backend Coordinator (56 Atomic FRs)",
    roleEn: "Business Analyst & Backend Coordinator (56 Atomic FRs)",
    color: "#0891b2",
    bg: "#ecfeff",
    border: "#a5f3fc"
  },
  30: {
    milestoneId: 1,
    titleVi: "SynapForge Solutions (Live TikTok 3D Ecosystem)",
    titleEn: "SynapForge Solutions (Live TikTok 3D Ecosystem)",
    roleVi: "Product Analyst & Realtime Analytics Lead",
    roleEn: "Product Analyst & Realtime Analytics Lead",
    color: "#d97706",
    bg: "#fffbeb",
    border: "#fde68a"
  },
  18: {
    milestoneId: 3,
    titleVi: "Đại học FPT (FU_DOC_WEB EdTech & Marketplace)",
    titleEn: "FPT University (FU_DOC_WEB EdTech & Marketplace)",
    roleVi: "Product Analyst & Full-Stack Lead",
    roleEn: "Product Analyst & Full-Stack Lead",
    color: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe"
  },
  31: {
    milestoneId: 1,
    titleVi: "SynapForge Solutions Portal & 8-Sprint Product Spec",
    titleEn: "SynapForge Solutions Portal & 8-Sprint Product Spec",
    roleVi: "IT Business Analyst & Product Scope Lead",
    roleEn: "IT Business Analyst & Product Scope Lead",
    color: "#7c3aed",
    bg: "#faf5ff",
    border: "#ddd6fe"
  },
  13: {
    milestoneId: 3,
    titleVi: "Đại học FPT (AgriLink B2B Marketplace)",
    titleEn: "FPT University (AgriLink B2B Marketplace)",
    roleVi: "Business & System Analyst (Nhóm 4 thành viên)",
    roleEn: "Business & System Analyst (4-Member Team)",
    color: "#059669",
    bg: "#ecfdf5",
    border: "#a7f3d0"
  },
  3: {
    milestoneId: 4,
    titleVi: "Hoạt Động Xã Hội & Cộng Đồng",
    titleEn: "Community Leadership & Social Impact",
    roleVi: "Project Lead & Điều phối Vận hành (30+ TNV)",
    roleEn: "Project Lead & Operations Coordinator (30+ Volunteers)",
    color: "#059669",
    bg: "#ecfdf5",
    border: "#a7f3d0"
  }
};

export const BRANDHUB_METRICS = [
  { value: "141", labelVi: "Atomic FRs & Use Cases", labelEn: "Atomic FRs & Use Cases", subVi: "Chuẩn Karl Wiegers SRS", subEn: "Karl Wiegers SRS Standard" },
  { value: "2.5K+", labelVi: "Test Cases & 320+ E2E", labelEn: "Test Cases & 320+ E2E", subVi: "Playwright Automation", subEn: "Playwright Automation" },
  { value: "79", labelVi: "Màn hình Mobile App", labelEn: "Mobile App Screens", subVi: "React Native + Web", subEn: "React Native + Web" },
  { value: "04", labelVi: "Nền tảng MXH Xuất bản", labelEn: "Social Platforms Synced", subVi: "FB, IG, TikTok, Threads", subEn: "FB, IG, TikTok, Threads" },
  { value: "0%", labelVi: "Tỷ lệ mất tin nhắn (DLQ)", labelEn: "Publishing Loss Rate", subVi: "RabbitMQ Retry lũy thừa", subEn: "Exponential Backoff DLQ" }
];

export const BRANDHUB_MICROSERVICES = [
  {
    id: "gateway",
    name: "brandhub-api-gateway",
    tag: "Port 8080 • Định Tuyến & Bảo Mật",
    tech: "Spring Cloud Gateway • WebFlux • JWT • Redis",
    descVi: "Cổng định tuyến tập trung, xác thực JWT phân tán, bảo vệ chống brute-force và Redis Rate Limiting.",
    descEn: "Unified entry gateway, distributed JWT authentication, brute-force protection & Redis rate limiting."
  },
  {
    id: "business",
    name: "brandhub-business-service",
    tag: "Port 8081 • Nghiệp Vụ Cốt Lõi",
    tech: "Java 21 • Spring Boot 3.3.5 • PostgreSQL • MongoDB",
    descVi: "Quản trị nghiệp vụ cốt lõi: Multi-tenant, phân quyền Agency/Brand/CTV, quy trình duyệt nội dung & thanh toán.",
    descEn: "Core domain logic: Multi-tenancy, Agency/Brand/Collaborator ACL, approval workflows & billing."
  },
  {
    id: "ai",
    name: "brandhub-ai-service",
    tag: "Port 8082 • AI & GraphRAG",
    tech: "Python FastAPI • ChromaDB • Neo4j • Groq Llama 3",
    descVi: "RAG học giọng điệu thương hiệu (Brand Voice), GraphRAG phân tích quan hệ KOL/Hashtag, sinh ảnh Stability AI.",
    descEn: "Brand voice RAG synthesis, Neo4j GraphRAG for KOL/trend detection, Stability AI visual generation."
  },
  {
    id: "publisher",
    name: "brandhub-publisher-service",
    tag: "Port 8083 • Xuất Bản Đa Kênh Async",
    tech: "Spring Boot 3 • RabbitMQ DLQ • Social Media APIs",
    descVi: "Tiêu thụ hàng đợi RabbitMQ, lập lịch tự động đăng bài lên Facebook, TikTok, Instagram, Threads, Zalo với DLQ retry.",
    descEn: "RabbitMQ consumer, auto-publishes to Facebook, TikTok, Instagram, Threads, Zalo with DLQ retries."
  },
  {
    id: "web",
    name: "brandhub-web-dashboard",
    tag: "Port 5173 / 3000 • Web App",
    tech: "React 18 • TypeScript • Vite • Tailwind CSS",
    descVi: "Dashboard điều khiển tập trung, quản lý chiến dịch, Kanban phê duyệt bài viết, lịch đăng bài trực quan.",
    descEn: "Unified admin portal, campaign manager, Kanban content approval board & visual calendar scheduler."
  },
  {
    id: "mobile",
    name: "brandhub-mobile-app",
    tag: "iOS & Android Companion",
    tech: "React Native • Expo • Push Notifications",
    descVi: "Ứng dụng di động đồng bộ thời gian thực, duyệt bài viết nhanh, nhận thông báo tiến độ chiến dịch tức thời.",
    descEn: "Real-time companion app for instant content approvals and push notifications on mobile."
  },
  {
    id: "infra",
    name: "brandhub-infrastructure",
    tag: "DevOps & Cụm Cloud",
    tech: "Docker Compose • AWS EC2 • GitHub Actions • Nginx",
    descVi: "Toàn bộ cụm container điều phối qua Docker Compose, CI/CD tự động kiểm thử và deploy lên AWS EC2.",
    descEn: "Full container cluster orchestrated via Docker Compose, automated CI/CD and AWS EC2 deployment."
  }
];

export const BRANDHUB_TEAM_ROLES = [
  {
    name: "Lê Trí Trung",
    roleVi: "IT Business Analyst, Product Lead & QA Lead",
    roleEn: "IT Business Analyst, Product Lead & QA Lead",
    avatarIcon: "FaUserTie",
    contributionsVi: [
      "Khảo sát 6 điểm nghẽn vận hành agency và chuẩn hóa 109 yêu cầu thô thành bộ SRS 141 chức năng nguyên tử (Karl Wiegers)",
      "Mô hình hóa BPMN 2.0 phê duyệt 3 cấp, thiết kế prototype Figma cho Web & 79 màn hình Mobile và quản lý backlog Jira",
      "Thiết lập ma trận truy vết RTM và chủ trì 2.500+ ca kiểm thử UAT cùng 320+ bộ Playwright E2E tự động",
      "Phối hợp thiết kế luồng tích hợp hàng đợi bất đồng bộ RabbitMQ DLQ đảm bảo 0% thất lạc bài xuất bản"
    ],
    contributionsEn: [
      "Analyzed 6 agency workflow bottlenecks and refined 109 raw requests into a 141-FR Atomic SRS (Karl Wiegers)",
      "Modeled 3-step BPMN 2.0 approvals, designed Figma prototypes across Web & 79 Mobile screens, and led Jira sprints",
      "Maintained full RTM traceability and led 2,500+ UAT test cases alongside 320+ automated Playwright E2E suites",
      "Specified RabbitMQ DLQ asynchronous publishing retry rules ensuring 0% message loss"
    ],
    tech: ["SRS (141 FRs)", "BPMN 2.0", "Figma", "Jira & RTM", "UAT & Playwright"],
    color: "#dceeb1"
  },
  {
    name: "Hà Văn Ân",
    roleVi: "Fullstack & AI Integration Engineer",
    roleEn: "Fullstack & AI Integration Engineer",
    avatarIcon: "FaLaptopCode",
    contributionsVi: [
      "Phát triển AI Microservice bằng Python FastAPI độc lập phục vụ sinh nội dung",
      "Tích hợp RAG Pipeline học ngữ điệu thương hiệu (Brand Voice) qua LangChain",
      "Kết nối LLM Groq (Llama 3 siêu tốc) và cơ chế Fallback an toàn sang Claude",
      "Xây dựng các module giao diện Web Dashboard bằng React 18, TypeScript & Vite"
    ],
    contributionsEn: [
      "Python FastAPI AI microservice engineering for automated content generation",
      "RAG pipeline with LangChain to capture and synthesize brand voice",
      "Dual LLM engine: Groq (Llama 3 high-throughput) with Claude fallback",
      "React 18 + TypeScript + Vite web dashboard module implementation"
    ],
    tech: ["Python FastAPI", "LangChain", "Groq Llama 3", "React 18", "TypeScript"],
    color: "#c5b0f4"
  },
  {
    name: "Nguyễn Thành Lộc",
    roleVi: "AI Team Lead & Data Pipelines",
    roleEn: "AI Team Lead & Data Pipelines",
    avatarIcon: "FaCode",
    contributionsVi: [
      "Trưởng nhóm AI dự án BrandHub, thiết kế pipeline tìm kiếm ngữ nghĩa RAG",
      "Xây dựng kiến trúc GraphRAG: Kết hợp ChromaDB (semantic search) + Neo4j (đồ thị quan hệ KOL/Brand/Hashtag)",
      "Thiết kế thuật toán phân tích xu hướng (Trend Detection) đa chiều",
      "Pipeline cào và tiền xử lý dữ liệu mạng xã hội quy mô lớn"
    ],
    contributionsEn: [
      "BrandHub AI Team Lead, architected semantic RAG retrieval pipelines",
      "GraphRAG architecture: ChromaDB (semantic vector) + Neo4j (KOL/Brand/Hashtag multi-hop graph)",
      "Multidimensional trend detection algorithm engineering",
      "Large-scale social data ingestion, crawling, and preprocessing pipelines"
    ],
    tech: ["GraphRAG", "Neo4j", "ChromaDB", "FastAPI", "Python", "Data Crawling"],
    color: "#f4ecd6"
  },
  {
    name: "Nguyễn Minh Tuấn",
    roleVi: "Backend Systems & Analytics Engineer",
    roleEn: "Backend Systems & Analytics Engineer",
    avatarIcon: "FaAward",
    contributionsVi: [
      "Kiến trúc Polyglot Persistence: PostgreSQL (giao dịch ACID, billing) + MongoDB (schema bài đăng linh hoạt)",
      "Thiết kế database schema tối ưu hóa phân quyền đa cấp Multi-tenant (Agency/Brand/CTV)",
      "Xây dựng Analytics Dashboard bóc tách KPI hiệu suất chiến dịch theo thời gian thực",
      "Module trích xuất báo cáo chuyên sâu định dạng Excel/PDF tự động"
    ],
    contributionsEn: [
      "Polyglot Persistence: PostgreSQL (ACID billing transactions) + MongoDB (dynamic social post schemas)",
      "Multi-tenant schema design for Agency, Enterprise, Brand, and Collaborator tiers",
      "Real-time campaign KPI analytics and reporting dashboard backend",
      "Automated enterprise Excel/PDF report generation engine"
    ],
    tech: ["PostgreSQL", "MongoDB", "Spring Boot 3", "Multi-tenant", "PDF/Excel Engine"],
    color: "#c8e6cd"
  },
  {
    name: "Nguyễn Chơn Phước",
    roleVi: "Java Backend & DevOps / Real-time Engineer",
    roleEn: "Java Backend & DevOps / Real-time Engineer",
    avatarIcon: "FaServer",
    contributionsVi: [
      "Xây dựng Publisher Service tích hợp API xuất bản 5 nền tảng: Facebook, TikTok, Instagram, Threads, Zalo",
      "Tích hợp Socket.IO và WebSockets cập nhật trạng thái đăng bài thời gian thực lên Dashboard",
      "Thiết lập CI/CD pipeline tự động hóa với GitHub Actions kiểm thử & build Docker",
      "Giám sát cụm server, cảnh báo tức thời qua Telegram Bot và cấu hình Nginx Reverse Proxy"
    ],
    contributionsEn: [
      "Publisher Service integrating social APIs: Facebook, TikTok, Instagram, Threads, Zalo",
      "Socket.IO & WebSockets for real-time publishing status telemetry to dashboard",
      "Automated CI/CD pipeline using GitHub Actions for testing and containerization",
      "Server cluster monitoring, Telegram Bot automated alerts & Nginx reverse proxy"
    ],
    tech: ["Spring Boot 3", "Socket.IO", "Social APIs", "GitHub Actions", "Nginx", "Telegram Bot"],
    color: "#efd4d4"
  }
];

export const BIENSOVIP_SPECS = [
  {
    icon: FaSearch,
    titleVi: "Pipeline 1,1 Triệu Bản Ghi Đấu Giá VPA & Lọc <8ms",
    titleEn: "1.1M+ VPA Auction Records & Sub-8ms GIN Index Query",
    descVi: "Đồng bộ và chuẩn hóa hơn 1,1 triệu bản ghi đấu giá quốc gia (830K+ biển số, 290K+ lượt trả giá); tối ưu 61 bảng PostgreSQL với GIN Index phản hồi dưới 8ms.",
    descEn: "Synchronized and normalized 1.1M+ national auction records (830K+ plates, 290K+ bids); 61 PostgreSQL tables with GIN Indexing responding under 8ms."
  },
  {
    icon: FaQrcode,
    titleVi: "Máy Trạng Thái FSM 4-Tab & Cọc Tự Động VietQR",
    titleEn: "4-Tab Finite State Machine & Automated VietQR Deposit",
    descVi: "Mô hình hóa vòng đời biển số bằng FSM 4-tab; khớp lệnh cọc qua Webhook ngân hàng dưới 0.5s kết hợp khóa phân tán Redis 15 phút chống bán trùng 100%.",
    descEn: "4-tab FSM lifecycle modeling; matches deposits in <0.5s via bank webhook with 15-minute Redis distributed lock preventing concurrent double deposits."
  },
  {
    icon: FaShareAlt,
    titleVi: "Trợ Lý Livestream TikTok 9:16 & Bàn Phím Tắt VFX/SFX",
    titleEn: "TikTok Live 9:16 Safe-Zone Assistant & VFX/SFX Soundboard",
    descVi: "Overlay khung dọc 9:16 né vùng chết comment TikTok, tra cứu comment thông minh <30ms và phím tắt F1–F6 kích hoạt hiệu ứng Pháo hoa / Lửa Rồng / Mưa Tiền Vàng.",
    descEn: "Vertical 9:16 Safe-Zone overlay avoiding TikTok comment dead-zones, <30ms smart comment lookup, and F1–F6 hotkeys triggering dual-audio VFX/SFX."
  },
  {
    icon: FaEnvelope,
    titleVi: "Soạn Email Marketing Kéo-Thả (UC27)",
    titleEn: "Drag & Drop Email Builder (UC27)",
    descVi: "Trình thiết kế email trực quan, kết nối Gmail/SMTP doanh nghiệp với 0đ phí phát sinh, tự động gửi hóa đơn và biên lai điện tử.",
    descEn: "Visual drag & drop email designer connected to private SMTP at zero recurring cost, auto-sending receipts."
  },
  {
    icon: FaBell,
    titleVi: "Thông báo biển mới theo nhu cầu & Broadcast",
    titleEn: "Smart Match Alerts & 1-Click Broadcast",
    descVi: "Tự động gửi email/Zalo thông báo khi có biển số đúng yêu cầu của khách; cho phép admin phát thông báo ưu đãi xả kho 1-click.",
    descEn: "Instant push notification when matching inventory arrives; 1-click bulk campaign broadcasts."
  },
  {
    icon: FaBalanceScale,
    titleVi: "Phong thủy 4 trụ (80 số Cát/Hung) & So sánh đa biển",
    titleEn: "4-Pillar Numerology (80-Number Rules) & Comparison Matrix",
    descVi: "Thuật toán chấm điểm hợp mệnh theo Bát tự / Ngũ hành & 80 số Cát/Hung; ma trận đối chiếu 3 biển số song song giúp tăng 35% tỷ lệ chốt cọc.",
    descEn: "Interactive Bazi/Five-Elements & 80-number numerology engine plus side-by-side comparison matrix lifting conversion by 35%."
  },
  {
    icon: FaUsers,
    titleVi: "Cổng Mạng Lưới 14 Cộng Tác Viên (CTV) & Chống Gian Lận",
    titleEn: "Affiliate Portal (14 Live Brokers) & Fraud Risk Scoring",
    descVi: "Cấp link UTM định danh riêng, công thức hoa hồng bậc thang tự động, chấm điểm rủi ro CTV (Risk Score) và duyệt lệnh rút tiền minh bạch.",
    descEn: "Unique UTM referral attribution, tiered commission ledger, automated CTV fraud risk scoring, and 1-click payout verification."
  }
];

export const BIENSOVIP_GALLERY = [
  {
    src: "/docs/images/biensovip_home_real.png",
    titleVi: "Trang Chủ Biensovip & Cổng Tìm Kiếm Biển Số Siêu Tốc <8ms",
    titleEn: "Biensovip Portal & Sub-8ms Fast License Plate Search",
    tag: "MARKETPLACE PORTAL"
  },
  {
    src: "/docs/images/biensovip_real_dashboard.png",
    titleVi: "Admin Dashboard: Telemetry 150 Biển Đã Bán & Tỷ Lệ Chốt Cọc 33.3%",
    titleEn: "Admin Dashboard: 150 Sold Plates & 33.3% Conversion Rate",
    tag: "ANALYTICS & METRICS"
  },
  {
    src: "/docs/images/biensovip_real_plates.png",
    titleVi: "Quản Trị Kho Biển Số (26 Trang): Phân Loại & Sinh Ảnh Mockup Hàng Loạt",
    titleEn: "Plate Inventory Manager (26 Pages): Multi-Filter & Batch Mockups",
    tag: "INVENTORY MGMT"
  },
  {
    src: "/docs/images/biensovip_real_ctv.png",
    titleVi: "Cổng Quản Trị 14 Cộng Tác Viên (CTV) & Cấp Link UTM Định Danh",
    titleEn: "Affiliate Portal: 14 Brokers & Unique UTM Referral Tracking",
    tag: "AFFILIATE SYSTEM"
  },
  {
    src: "/docs/images/biensovip_real_audit.png",
    titleVi: "Nhật Ký Hệ Thống Bất Biến (Audit Trail) & Giám Sát Rủi Ro PCI-DSS",
    titleEn: "Immutable Audit Log Trail & Security Risk Monitoring",
    tag: "SECURITY & AUDIT"
  },
  {
    src: "/docs/images/biensovip_real_fengshui.png",
    titleVi: "Bộ Công Cụ Quản Trị Phong Thủy 4 Trụ & Chấm Điểm Hợp Mệnh Ngũ Hành",
    titleEn: "4-Pillar Feng Shui Rules Engine & Affinity Scoring Module",
    tag: "FENG SHUI ENGINE"
  },
  {
    src: "/docs/images/biensovip_real_comparison.png",
    titleVi: "Phân Tích 96 Phiên So Sánh Đa Biển & 6.380 Lượt Tìm Kiếm Người Dùng",
    titleEn: "Multi-Plate Comparison Analytics & 6,380 Search Queries",
    tag: "SEARCH INTELLIGENCE"
  }
];

export const BRANDHUB_GALLERY = [
  {
    src: "/docs/images/DA-D19-01.png",
    titleVi: "Dashboard Quản Trị Chiến Dịch & Telemetry Đa Kênh Thời Gian Thực",
    titleEn: "Campaign Command Dashboard & Real-time Multichannel Telemetry",
    tag: "COMMAND CENTER"
  },
  {
    src: "/docs/images/DA-D19-02.png",
    titleVi: "Báo Cáo Hiệu Suất Chiến Dịch & Biểu Đồ Tăng Trưởng Chỉ Số Tương Tác",
    titleEn: "Campaign Analytics & Multi-channel Engagement Growth Metrics",
    tag: "ANALYTICS"
  },
  {
    src: "/docs/images/DA-D19-03.png",
    titleVi: "Lập Lịch Xuất Bản Tự Động Đa Nền Tảng (FB, TikTok, IG, Threads, Zalo)",
    titleEn: "Automated Multichannel Calendar Publishing Scheduler",
    tag: "SCHEDULER"
  },
  {
    src: "/docs/images/DA-D19-04.png",
    titleVi: "Studio AI Sinh Bài Viết Theo Ngữ Điệu Thương Hiệu (Brand Voice RAG)",
    titleEn: "AI Content Generation Studio with Brand Voice RAG Context",
    tag: "AI STUDIO"
  },
  {
    src: "/docs/images/DA-D19-05.png",
    titleVi: "Kiến Trúc Hạ Tầng Cụm Microservices & Điều Phối Docker Container",
    titleEn: "Microservices Infrastructure Cluster & Container Orchestration",
    tag: "INFRASTRUCTURE"
  },
  {
    src: "/docs/images/DA-D19-06.png",
    titleVi: "Phân Quyền Tổ Chức Đa Cấp Multi-Tenant (Agency / Brand / CTV)",
    titleEn: "Multi-Tenant Access Control & Brand Organization Matrix",
    tag: "MULTI-TENANT"
  },
  {
    src: "/docs/images/DA-D19-07.png",
    titleVi: "Bảng Kanban Quản Lý Quy Trình Soạn Thảo & Duyệt Bài Đa Cấp",
    titleEn: "Kanban Board for Multi-tier Content Review & Approval Pipeline",
    tag: "KANBAN WORKFLOW"
  },
  {
    src: "/docs/images/DA-D19-08.png",
    titleVi: "Trình Soạn Thảo Đa Phương Tiện Chuẩn Hóa Khung Kích Thước Từng MXH",
    titleEn: "Rich Media Post Editor with Social Aspect-Ratio Presets",
    tag: "RICH EDITOR"
  },
  {
    src: "/docs/images/DA-D19-09.png",
    titleVi: "Trung Tâm Kết Nối & Xác Thực OAuth 5 Nền Tảng Mạng Xã Hội",
    titleEn: "OAuth Connection Center for 5 Integrated Social Networks",
    tag: "OAUTH INTEGRATION"
  },
  {
    src: "/docs/images/DA-D19-12.png",
    titleVi: "Bảng Giám Sát Hàng Đợi RabbitMQ Async & Cơ Chế Dead Letter Queue (DLQ)",
    titleEn: "RabbitMQ Async Queue Monitoring & Dead Letter Queue Handler",
    tag: "RABBITMQ MONITOR"
  }
];
