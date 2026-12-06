import {
  FaGraduationCap,
  FaCode,
  FaCertificate,
  FaTrophy,
  FaGlobe,
  FaUsers,
  FaCrown,
  FaMicrophone,
  FaVideo,
  FaUser,
  FaLaptopCode,
  FaSun,
  FaLightbulb,
  FaEnvelope,
  FaNewspaper,
  FaRocket,
} from "react-icons/fa";
import NewAvatar from "./assets/information/image.png";
import { allPosts } from "./data/posts";

// Verified Live Production & Architecture Screenshots
const JobFinderShot1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783870959/my-website/assets/projects/screenshots/1-job-finder.png";
const JobFinderShot2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579568/my-website/assets/projects/screenshots/yfy17yiopbaz9vlzvv1m.png";
const JobFinderLogoShot = "/docs/images/jobfinder_logo.png";

const BiensovipShot1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789353578/my-website/assets/projects/screenshots/biensovip_1_home.png";
const BiensovipShot2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789353581/my-website/assets/projects/screenshots/biensovip_2_detail.png";
const BiensovipShot3 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579610/my-website/assets/projects/screenshots/nxlufqwkaozhvd5h7tk2.png";
const BiensovipShot4 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579613/my-website/assets/projects/screenshots/vl8kafmfubidwk3mugcb.png";

const DreamersShot1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579570/my-website/assets/projects/screenshots/pic_1_of_131.jpg";
const DreamersShot2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579573/my-website/assets/projects/screenshots/pic_10_of_131.jpg";

const McHubShot1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579575/my-website/assets/projects/screenshots/01-landing.png";
const McHubShot2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579578/my-website/assets/projects/screenshots/01-dashboard-full.png";
const McHubShot3 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579580/my-website/assets/projects/screenshots/04-voice-library.png";

const AgriLinkShot1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579596/my-website/assets/projects/screenshots/dash-01-admin-dashboard.png";
const AgriLinkShot2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579599/my-website/assets/projects/screenshots/auth-00-login.png";

const BrandHubShot1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579601/my-website/assets/projects/screenshots/DA-D19-01.png";
const BrandHubShot2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579603/my-website/assets/projects/screenshots/DA-D19-02.png";

const ThreadLearnShot1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579605/my-website/assets/projects/screenshots/slide_07_pipeline.png";
const ThreadLearnShot2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579607/my-website/assets/projects/screenshots/slide_11_main_results.png";

const TikTokLive3DShot = "/docs/images/tiktok_live_3d.jpg";
const SynapForgeArchShot = "/docs/images/architecture_infographic.png";
const FuDocWebShot = "/docs/images/DA-D19-09.png";

// Verified Certificate Assets
const DreamersResfresImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962644/my-website/assets/Certificate/Event/DreamersResfres.png";
const AIAgentsImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962650/my-website/assets/Certificate/TechnologyCertificates/CertificateOfCompletion_Build_AI_Agents_and_Automate_Workflows_with_n8n-1.png";
const DataVisualizationImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962653/my-website/assets/Certificate/TechnologyCertificates/Data_Visualization.png";
const HTMLCSSDepthImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962656/my-website/assets/Certificate/TechnologyCertificates/HTML_and_CSS_in_depth-1.png";
const JSAlgorithmsImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962662/my-website/assets/Certificate/TechnologyCertificates/JavaScript_Algorithms.png";
const ProgrammingJSImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962663/my-website/assets/Certificate/TechnologyCertificates/Programming_with_JavaScript-1.png";
const RoboticsImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962666/my-website/assets/Certificate/TechnologyCertificates/Robotics.jpg";
const IELTSRealImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783838534/my-website/assets/Certificate/Language/IELTS_Real.png";
const FsoftOJTImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783838532/my-website/assets/Certificate/Language/FPT_OJT.png";
const HackathonCVImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1787394791/my-website/assets/Certificate/AI_Computer_Vision.png";
const CertOfMeritImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1787394844/my-website/assets/Certificate/giaykhen387.png";
const HocBong2023Image =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783838533/my-website/assets/Certificate/Language/HocBong2023.png";
const IBMRAGLangChainImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783838587/my-website/assets/Certificate/TechnologyCertificates/IBM_RAG_LangChain-1.png";
const AIAgentsRAGLangChainImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783839671/my-website/assets/Certificate/TechnologyCertificates/AIAgents_RAG_LangChain-1.png";
const EthicsOfAIImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783840250/my-website/assets/Certificate/TechnologyCertificates/EthicsOfAI-1.png";
const PMInitiatingImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783840252/my-website/assets/Certificate/TechnologyCertificates/PMInitiating-1.png";
const PMCapstoneImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783840251/my-website/assets/Certificate/TechnologyCertificates/PMCapstone-1.png";

// Activity Photos
const InnocodeCampActivityImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962667/my-website/assets/activities/Dreamers_Innocode_Camp.png";
const MicHomeFUMClubImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962668/my-website/assets/activities/Mic_Home_FUM_Club.jpg";
const ResFresActivityImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962644/my-website/assets/Certificate/Event/DreamersResfres.png";
const CharityFundraisingImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962670/my-website/assets/activities/Dreamers_Charity_Fundraising.jpg";
const GalaHonTanDatVietImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962672/my-website/assets/activities/Gala_HonTanDatViet.jpg";
const DuAnDreamHighImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962681/my-website/assets/activities/Du_An_Dream_High.jpg";
const AIRoboticsImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962685/my-website/assets/activities/AI_Robotics_Referee.jpg";
const AlumniGuidanceImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962690/my-website/assets/activities/Alumni_Career_Guidance_Talk.jpg";

// Education Memories & Slider
const FPTMemory1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962692/my-website/assets/educationMemories/FPT_Memory_1.jpg";
const MalaysiaMemory =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962693/my-website/assets/educationMemories/Malaysia_Memory.jpg";
const PCTMemory =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962694/my-website/assets/educationMemories/PCT_Graduation_Memory.jpg";

const SliderImg1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962695/my-website/assets/slider/SliderImg1.jpg";
const SliderImg2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962696/my-website/assets/slider/SliderImg2.jpg";
const SliderImg3 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962697/my-website/assets/slider/SliderImg3.jpg";
const SliderImg4 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962699/my-website/assets/slider/SliderImg4.jpg";

export const personalInfo = {
  name: "Lê Trí Trung",
  title: "IT Business Analyst & Product Team Lead",
  profileImage: NewAvatar,
  cv: "/LeTriTrung_EN.pdf",
  cvVi: "/LeTriTrung_VI.pdf",
  logo: NewAvatar,
  intro:
    "Business Analyst (IT BA) & Trưởng nhóm Phát triển Sản phẩm tại SynapForge Solutions. Cử nhân CNTT - Kỹ thuật Phần mềm ĐH FPT (Tốt nghiệp: 12/2026, GPA 3.4/4.0), cựu Thực tập sinh FPT Software, sở hữu IELTS 6.0, Quán quân Hackathon CV 2026 (SIT Singapore) và trực tiếp biên soạn 370+ Atomic FRs SRS cho các hệ thống đang vận hành.",
  contact: {
    email: "letritrung2605@gmail.com",
    secondaryEmail: "trungletri@synapforge.id.vn",
    phone: "(+84) 912 158 715",
    birthday: "26/05/2005",
    location: "TP. Hồ Chí Minh & TP. Đà Nẵng, Việt Nam",
    facebook: "https://www.facebook.com/trung.le.2605",
    instagram: "https://www.instagram.com/trung.le.2605/?hl=en",
    github: "https://github.com/trung2605",
    linkedin: "https://www.linkedin.com/in/trungle2605/",
    baDocsBiensovip: "https://drive.google.com/drive/u/0/folders/1Co2k-tGTlGEEEJ1jY04arhtNMuqyW4gu",
    baDocsBrandHub: "https://drive.google.com/drive/folders/1CjfeDVfT30N12sL61ZIaIECzalY8bJIY?usp=sharing",
  },
  story: {
    title: "Hành Trình Nghề Business Analyst",
    content:
      "Mình là **Lê Trí Trung** (sinh năm 2005), **IT Business Analyst kiêm Trưởng nhóm Phát triển Sản phẩm** tại **SynapForge Solutions** (`synapforge.id.vn`). Thế mạnh cốt lõi của mình là đứng ở giao điểm giữa Nghiệp vụ và Kỹ thuật: trực tiếp phỏng vấn khách hàng (Stakeholder Elicitation), phân tích khoảng trống hiện trạng – mục tiêu (`As-Is / To-Be`), biên soạn đặc tả **BRD / SRS / User Stories** chuẩn Karl Wiegers (3rd Ed.), mô hình hóa quy trình **BPMN 2.0 / UML / FSM**, truy vấn dữ liệu **SQL** và chủ trì kiểm thử nghiệm thu **UAT**.\n\nMình tốt nghiệp Cử nhân Kỹ thuật Phần mềm tại **[Trường Đại học FPT](/achievements?tab=education)** (**Tốt nghiệp: 12/2026 · GPA 3.4/4.0**), hoàn thành kỳ thực tập doanh nghiệp tại **FPT Software**, tham gia **Du học chuyển tiếp Quốc tế** tại **ĐH TAR UMT Kuala Lumpur, Malaysia** (12/2023), sở hữu chứng chỉ **IELTS Academic 6.0** (IDP Education, 04/2026 — viết SRS/BRD/Test Cases song ngữ) và là cựu học sinh **THPT Phan Châu Trinh** (**GPA 9.2/10.0**).\n\nNền tảng Kỹ thuật Phần mềm giúp mình làm việc sát cánh cùng đội ngũ Dev và QC mà không bị độ trễ giao tiếp: hiểu sâu thiết kế CSDL quan hệ (61 bảng PostgreSQL), API/Webhook (`RESTful`, `VietQR`, `PayOS`), hàng đợi bất đồng bộ và kiểm thử tự động. Mình cũng đạt **[Quán quân (1st Place) Hackathon Computer Vision 2026](/achievements?tab=prizes)** tại **SIT Singapore**, là **[Đồng tác giả bài báo quốc tế ICTA 2026](/achievements?tab=prizes)** và là Đội trưởng vào **Chung kết Toàn quốc InnoCodeCamp 2025 & ResFes 2024**.\n\nBa hồ sơ dự án tiêu biểu minh chứng rõ nhất năng lực phân tích nghiệp vụ của mình:\n1. **[Biensovip.com](/projects/26) (Lead Business Analyst & Product Lead):** Khảo sát quy trình sổ sách thủ công với chủ doanh nghiệp để chuẩn hóa **57 Use Cases & 85 Business Rules**, thiết kế mô hình dữ liệu 61 bảng PostgreSQL, máy trạng thái đơn hàng **4-state FSM**, luồng đối soát cọc tự động **VietQR Webhook (`<0.5s`)** và nghiệm thu **2.772 ca kiểm thử**, đưa MVP chạy thật đúng hạn 30 ngày.\n2. **[BrandHub](/projects/14) (IT Business Analyst & QA/UAT Lead):** Phân tích 6 điểm nghẽn vận hành agency để chuyển hóa 109 yêu cầu thô thành **141 Atomic FRs SRS** (Karl Wiegers Zero-Manage Rule), vẽ quy trình **BPMN 2.0 duyệt 3 bước**, thiết kế wireframe Figma cho Web & **79 màn hình Mobile**, quản lý backlog Jira và chủ trì **2.500+ ca UAT & 320+ kịch bản E2E** tại `brandhub.id.vn`.\n3. **[The MC Hub](/projects/11) (Product Business Analyst & Team Lead):** Khảo sát nhu cầu đào tạo kỹ năng nói, biên soạn **116 Atomic FRs SRS** kèm **139 sơ đồ UML trên Visual Paradigm**, định nghĩa thang chấm điểm 5 trụ cột từ 10 chỉ số âm học, thu hút **87 học viên MC & 20 gói trả phí ngay tháng đầu**.\n\nNgoài công việc chuyên môn, kinh nghiệm làm **MC cho hơn 50 sự kiện lớn (600–1.000+ khán giả)**, Trưởng ban Trọng tài giải **FPTU AI & Robotics 2025** và điều hành **30+ tình nguyện viên tại [The Dreamers](/activities)** giúp mình rèn khả năng lắng nghe, đặt câu hỏi khai thác yêu cầu, thuyết trình giải pháp và điều phối các bên liên quan mạch lạc.",
  },
};

export const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certificates" },
  { name: "Prizes", href: "#prizes" },
  { name: "Activities", href: "#activities" },
];

export const highlights = [
  {
    title: "Khảo Sát Nghiệp Vụ & Đặc Tả BRD / SRS",
    description:
      "Phỏng vấn stakeholder, phân tích As-Is / To-Be, biên soạn hơn 370 Atomic FRs (Karl Wiegers SRS), User Stories & Acceptance Criteria, mô hình hóa BPMN 2.0, 139+ sơ đồ UML và máy trạng thái 4-state FSM.",
    icon: <FaRocket className="w-8 h-8" style={{ color: "#18181B" }} />,
  },
  {
    title: "Truy Vấn SQL, Thiết Kế Dữ Liệu & API Specs",
    description:
      "Nền tảng Kỹ thuật Phần mềm vững chắc: thiết kế ERD & Data Dictionary (61 bảng PostgreSQL), viết SQL nâng cao (JOIN, CTE, Window Functions) và đặc tả tích hợp RESTful API / VietQR Webhook.",
    icon: <FaGlobe className="w-8 h-8" style={{ color: "#18181B" }} />,
  },
  {
    title: "Kiểm Thử Nghiệp Vụ UAT & Truy Vết Yêu Cầu",
    description:
      "Xây dựng ma trận truy vết RTM hai chiều (Spec -> Task -> Test), thiết kế và nghiệm thu 2.500+ ca UAT (BrandHub), 2.772+ ca kiểm thử hệ thống (Biensovip) và soạn thảo tài liệu hướng dẫn người dùng.",
    icon: <FaTrophy className="w-8 h-8" style={{ color: "#18181B" }} />,
  },
  {
    title: "Giao Tiếp Stakeholder & Điều Phối Agile/Scrum",
    description:
      "Điều phối nhóm 6 thành viên trên Jira/Confluence, IELTS 6.0 viết tài liệu song ngữ, dẫn dắt hơn 50 sự kiện quy mô 1.000+ khán giả và Quán quân Hackathon tại SIT Singapore 2026.",
    icon: <FaUsers className="w-8 h-8" style={{ color: "#18181B" }} />,
  },
];

export const aboutSliderImages = [
  { id: 1, source: SliderImg1, alt: "FPT University Campus", caption: "" },
  { id: 2, source: SliderImg2, alt: "Coding & Architecture", caption: "" },
  { id: 3, source: SliderImg3, alt: "Event MC Host", caption: "" },
  { id: 4, source: SliderImg4, alt: "Engineering Team Sync", caption: "" },
];

export const experienceBlocks = [
  {
    id: 1,
    title: "Competitive Coding & Research",
    icon: <FaTrophy fontSize={30} />,
    description: "Winner at SIT Singapore Computer Vision Hackathon 2026, ICTA 2026 Co-Author, and National Finalist at Innocode Camp & ResFes.",
    color: "from-amber-400 to-amber-600",
  },
  {
    id: 2,
    title: "Product & Team Leadership",
    icon: <FaCrown fontSize={30} />,
    description: "Leading a 6-member engineering team at SynapForge Solutions and 30+ student volunteers at The Dreamers Organization.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    id: 3,
    title: "Public Speaking & Stakeholder Discovery",
    icon: <FaMicrophone fontSize={30} />,
    description: "Hosted 50+ tech & university events (600–1,000+ attendees) and led direct client elicitation workshops.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: 4,
    title: "Cross-Cultural Execution",
    icon: <FaVideo fontSize={30} />,
    description: "International study exchange at TAR UMT Malaysia, SIT Singapore hackathon victory, and IELTS Academic 6.0.",
    color: "from-orange-500 to-red-600",
  },
];

export const education = [
  {
    id: 1,
    commitHash: "f8e21a9",
    branch: "main",
    branchLabel: "main / production",
    school: "SynapForge Solutions",
    degree: "IT Business Analyst & Product Team Lead",
    degreeVi: "IT Business Analyst & Trưởng nhóm Phát triển Sản phẩm",
    degreeEn: "IT Business Analyst & Product Team Lead",
    duration: "04/2026 - Hiện tại",
    gpa: "370+ Atomic FRs",
    status: "Current",
    techStack: ["BRD / SRS (Karl Wiegers)", "BPMN 2.0 / UML / FSM", "Figma Wireframing", "SQL (PostgreSQL)", "Jira & Agile/Scrum", "UAT (2,500+ TCs)"],
    diffStat: "370+ Atomic FRs · 2,500+ UAT Cases · MVP 30 Days",
    highlights: [
      "Trực tiếp khảo sát yêu cầu khách hàng doanh nghiệp, phân tích As-Is / To-Be, biên soạn BRD/SRS (370+ Atomic FRs) và thiết kế wireframe Figma",
      "Mô hình hóa luồng nghiệp vụ bằng BPMN 2.0, 139+ sơ đồ UML và máy trạng thái 4-state FSM; quản lý backlog Agile/Scrum của nhóm 6 thành viên trên Jira",
      "Chủ trì kiểm thử nghiệm thu UAT (2.500+ ca trên BrandHub, 2.772+ ca trên Biensovip.com), đối soát dữ liệu SQL và đào tạo bàn giao vận hành"
    ],
    description:
      "Đảm nhiệm vai trò **IT Business Analyst & Trưởng nhóm Phát triển Sản phẩm** tại **SynapForge Solutions** (`synapforge.id.vn`): khảo sát stakeholder, đặc tả BRD/SRS/BPMN, thiết kế prototype Figma và chủ trì UAT cho **Biensovip.com** & **BrandHub**.",
    descriptionVi:
      "Đảm nhiệm vai trò **IT Business Analyst & Trưởng nhóm Phát triển Sản phẩm** tại **SynapForge Solutions** (`synapforge.id.vn`): khảo sát stakeholder, đặc tả BRD/SRS/BPMN, thiết kế prototype Figma và chủ trì UAT cho **Biensovip.com** & **BrandHub**.",
    descriptionEn:
      "Serving as **IT Business Analyst & Product Team Lead** at **SynapForge Solutions** (`synapforge.id.vn`), leading client discovery interviews, BRD/SRS specifications, BPMN/UML/FSM modeling, Figma wireframing, and UAT sign-off across **Biensovip.com** and **BrandHub**.",
  },
  {
    id: 2,
    commitHash: "e7b04c2",
    branch: "feature/enterprise-ojt",
    branchLabel: "enterprise / ba-qa-support",
    school: "FPT Software (FSoft Đà Nẵng)",
    degree: "Software Engineering Intern (Enterprise Systems & BA/QA Support)",
    degreeVi: "Thực tập sinh Kỹ thuật Phần mềm (Phân tích Yêu cầu & Kiểm thử Dữ liệu)",
    degreeEn: "Software Engineering Intern (Requirements Analysis & Data QA)",
    duration: "08/2025 - 12/2025",
    gpa: "Passed (Xuất sắc)",
    status: "Completed",
    techStack: ["Requirements Breakdown", "SQL (JOIN, GROUP BY)", "Postman REST API", "Agile / Scrum", "OutSystems & Spring Boot"],
    diffStat: "Enterprise Agile/Scrum · SQL & API Verification",
    highlights: [
      "Phối hợp làm rõ yêu cầu nghiệp vụ từng Sprint, phân rã task và xây dựng module doanh nghiệp trong quy trình Agile/Scrum chuẩn FPT Software",
      "Viết truy vấn SQL (JOIN, GROUP BY) đối soát tính toàn vẹn dữ liệu quan hệ và kiểm thử luồng tích hợp RESTful API bằng Postman",
      "Tham gia Daily Standup, Sprint Planning, Sprint Review và lập tài liệu mô tả luồng xử lý theo kiến trúc 4-Layer"
    ],
    description:
      "Thực tập tại **FPT Software** trong môi trường Agile/Scrum doanh nghiệp: phối hợp làm rõ yêu cầu, đối soát dữ liệu bằng **SQL**, kiểm thử **RESTful API qua Postman** và phát triển module OutSystems / Spring Boot.",
    descriptionVi:
      "Thực tập tại **FPT Software** trong môi trường Agile/Scrum doanh nghiệp: phối hợp làm rõ yêu cầu, đối soát dữ liệu bằng **SQL**, kiểm thử **RESTful API qua Postman** và phát triển module OutSystems / Spring Boot.",
    descriptionEn:
      "Completed an enterprise Agile/Scrum internship at **FPT Software**, supporting sprint requirement clarification, relational data verification via **SQL**, **Postman REST API** testing, and OutSystems / Spring Boot delivery.",
  },
  {
    id: 3,
    commitHash: "d6a13b5",
    branch: "academic/cs-research",
    branchLabel: "academic / graduation-12-2026",
    school: "Trường Đại học FPT (FPT University)",
    degree: "Cử nhân CNTT — Chuyên ngành Kỹ thuật Phần mềm (Tốt nghiệp: 12/2026)",
    degreeVi: "Cử nhân CNTT — Chuyên ngành Kỹ thuật Phần mềm (Tốt nghiệp: 12/2026)",
    degreeEn: "B.S. in Information Technology — Software Engineering (Graduation: 12/2026)",
    duration: "09/2023 - 12/2026",
    gpa: "GPA 3.4/4.0",
    status: "Completed",
    techStack: ["Software Requirements (BA)", "System Analysis & Design", "Java 21 / .NET 8", "Database Systems & SQL", "Software Testing & QA"],
    diffStat: "Tốt nghiệp 12/2026 · GPA 3.4/4.0 · Quán quân SIT 2026",
    highlights: [
      "Tốt nghiệp Cử nhân Kỹ thuật Phần mềm (12/2026) với điểm trung bình tích lũy GPA 3.4/4.0 và danh hiệu Sinh viên Giỏi học kỳ",
      "Quán quân (1st Place) Hackathon Computer Vision 2026 tại Viện Công nghệ Singapore (SIT Singapore, 08/2026)",
      "Đồng tác giả Bài báo Khoa học Quốc tế ICTA 2026; Đội trưởng Chung kết Toàn quốc InnoCodeCamp 2025 & ResFes 2024"
    ],
    description:
      "Tốt nghiệp chuyên ngành **Kỹ thuật Phần mềm** (12/2026) với **GPA 3.4/4.0**. Đạt **Quán quân Hackathon Computer Vision 2026 (SIT Singapore)**, **Đồng tác giả bài báo quốc tế ICTA 2026** và **Chung kết Toàn quốc InnoCodeCamp 2025**.",
    descriptionVi:
      "Tốt nghiệp chuyên ngành **Kỹ thuật Phần mềm** (12/2026) với **GPA 3.4/4.0**. Đạt **Quán quân Hackathon Computer Vision 2026 (SIT Singapore)**, **Đồng tác giả bài báo quốc tế ICTA 2026** và **Chung kết Toàn quốc InnoCodeCamp 2025**.",
    descriptionEn:
      "Graduated with a B.S. in **Software Engineering** (12/2026, **GPA 3.4/4.0**). Won **1st Place at SIT Singapore Computer Vision Hackathon 2026**, co-authored an **ICTA 2026 international paper**, and led teams to **National Finals at InnoCodeCamp 2025 & ResFes 2024**.",
  },
  {
    id: 4,
    commitHash: "b4f98e1",
    branch: "global/mobility-exchange",
    branchLabel: "global / international",
    school: "TAR UMT University, Kuala Lumpur, Malaysia",
    degree: "Du học chuyển tiếp Quốc tế (International Study Abroad Programme)",
    degreeVi: "Du học chuyển tiếp Quốc tế (International Study Abroad Programme)",
    degreeEn: "International Study Abroad Exchange Representative",
    duration: "12/2023",
    gpa: "IELTS 6.0 Verified",
    status: "Completed",
    techStack: ["Academic English (IELTS 6.0)", "Cross-Cultural Collaboration", "Global Tech Seminars"],
    diffStat: "Kuala Lumpur, Malaysia · International Mobility",
    highlights: [
      "Đại diện sinh viên Đại học FPT tham gia chương trình Du học chuyển tiếp Quốc tế tại ĐH TAR UMT, Kuala Lumpur, Malaysia",
      "Làm việc nhóm và thuyết trình hoàn toàn bằng Tiếng Anh cùng sinh viên quốc tế Đông Nam Á",
      "Sở hữu chứng chỉ IELTS Academic 6.0 (IDP Education cấp 04/2026), trực tiếp viết tài liệu SRS/BRD song ngữ"
    ],
    description:
      "Tham gia chương trình **Du học chuyển tiếp Quốc tế** tại **ĐH TAR UMT, Kuala Lumpur, Malaysia** (12/2023), kết hợp năng lực tiếng Anh học thuật **IELTS 6.0** trong đọc hiểu và biên soạn đặc tả kỹ thuật.",
    descriptionVi:
      "Tham gia chương trình **Du học chuyển tiếp Quốc tế** tại **ĐH TAR UMT, Kuala Lumpur, Malaysia** (12/2023), kết hợp năng lực tiếng Anh học thuật **IELTS 6.0** trong đọc hiểu và biên soạn đặc tả kỹ thuật.",
    descriptionEn:
      "Selected for the **International Study Abroad Programme** at **TAR UMT University in Kuala Lumpur, Malaysia** (12/2023), backed by an **IELTS Academic 6.0** certification for bilingual BA/SRS documentation.",
  },
  {
    id: 5,
    commitHash: "a1c72f0",
    branch: "foundation/stem-roots",
    branchLabel: "roots / foundation",
    school: "Trường THPT Phan Châu Trinh, TP. Đà Nẵng",
    degree: "Tốt nghiệp Trung học Phổ thông",
    degreeVi: "Tốt nghiệp Trung học Phổ thông",
    degreeEn: "High School Diploma",
    duration: "09/2020 - 06/2023",
    gpa: "GPA 9.2/10.0",
    status: "Graduated",
    techStack: ["Mathematics", "Algorithmic Logic", "Public Speaking"],
    diffStat: "GPA 9.2/10.0 · Best Interview Winner",
    highlights: [
      "Tốt nghiệp với điểm trung bình GPA 9.2/10.0 tại Trường THPT Phan Châu Trinh, Đà Nẵng",
      "Đạt Giải Nhất Phần thi Ứng xử (Best Interview) và Á quân Chung cuộc Cuộc thi Tài năng Thanh lịch cấp trường (04/2022)"
    ],
    description:
      "Tốt nghiệp Trường THPT Phan Châu Trinh, Đà Nẵng với **điểm trung bình 9.2/10.0**; đạt Giải Nhất phần thi Ứng xử cấp trường.",
    descriptionVi:
      "Tốt nghiệp Trường THPT Phan Châu Trinh, Đà Nẵng với **điểm trung bình 9.2/10.0**; đạt Giải Nhất phần thi Ứng xử cấp trường.",
    descriptionEn:
      "Graduated from Phan Chau Trinh High School in Da Nang with a **9.2/10.0 GPA** and won First Place in the school-wide Talent Contest Interview Round.",
  },
];

export const educationMemories = [
  {
    id: 1,
    source: FPTMemory1,
    alt: "FPT University Software Engineering",
    caption: "Học tập và nghiên cứu Kỹ thuật Phần mềm tại Đại học FPT.",
    year: 2026,
  },
  {
    id: 2,
    source: MalaysiaMemory,
    alt: "TAR UMT Malaysia International Exchange",
    caption: "Chương trình trao đổi sinh viên quốc tế tại Kuala Lumpur, Malaysia.",
    year: 2023,
  },
  {
    id: 3,
    source: PCTMemory,
    alt: "Phan Chau Trinh High School Graduation",
    caption: "Lễ tốt nghiệp tại Trường THPT Phan Châu Trinh, Đà Nẵng (GPA 9.2/10.0).",
    year: 2023,
  },
];

export const skills = [
  {
    category: "Business Analysis & Documentation",
    items: [
      { name: "Requirements Elicitation & Gap Analysis (As-Is / To-Be)", level: 94 },
      { name: "BRD / SRS (370+ Atomic FRs) & User Stories / AC", level: 94 },
      { name: "Process Modeling (BPMN 2.0, UML, ERD, 4-State FSM)", level: 92 },
      { name: "Figma Wireframing & Interactive Prototyping", level: 90 },
    ],
  },
  {
    category: "SQL, Data Modeling & API Analysis",
    items: [
      { name: "SQL (JOIN, GROUP BY, CTE, Window Fn · PostgreSQL)", level: 90 },
      { name: "Relational ERD & Data Dictionary (61+ Tables)", level: 90 },
      { name: "RESTful API & Webhook Specs (Postman, VietQR, PayOS)", level: 92 },
      { name: "Excel / Sheets (Pivot, XLOOKUP) & Looker Studio", level: 88 },
    ],
  },
  {
    category: "UAT, Quality Assurance & Agile Delivery",
    items: [
      { name: "UAT Planning & Test Case Design (2,500+ TCs)", level: 92 },
      { name: "Requirements Traceability Matrix (RTM) & Defect Triage", level: 90 },
      { name: "Jira, Confluence, Draw.io & Visual Paradigm", level: 92 },
      { name: "Agile / Scrum, Kanban & Phased MVP Scoping", level: 90 },
    ],
  },
  {
    category: "Domain Knowledge & Technical Foundation",
    items: [
      { name: "E-Commerce, Auction & Fintech Payment Flows", level: 92 },
      { name: "Multi-Role SaaS, Agency Approval & EdTech Domains", level: 90 },
      { name: "System Architecture Literacy (.NET 8, Java Spring Boot)", level: 88 },
      { name: "Playwright E2E Automation & AI-Assisted BA Workflows", level: 88 },
    ],
  },
];

// ============================================================================
// STRICTLY CURATED PRODUCTION, ENTERPRISE & RESEARCH PROJECTS (10 ITEMS)
// All toy clones, classroom warmups, and personal fun prototypes removed.
// ============================================================================
export const projects = [
  {
    id: 26,
    title: "Biensovip.com: Sàn Giao Dịch, Đấu Giá & Định Giá Biển Số Quốc Gia",
    role: "Lead Business Analyst & Product Lead (Kiêm Kiến trúc Dữ liệu)",
    roleVi: "Lead Business Analyst & Product Lead (Kiêm Kiến trúc Dữ liệu)",
    roleEn: "Lead Business Analyst & Product Lead",
    duration: "06/2026 – Hiện tại",
    image: BiensovipShot1,
    description:
      "End-to-end B2B/B2C digital transformation case study shipped as a live MVP in **30 days**: conducted direct stakeholder As-Is/To-Be discovery, authored **57 Use Cases & 85 Business Rules**, designed a **61-table PostgreSQL ERD (`<8ms` GIN Index)** across **1.1M+ VPA auction records**, modeled a **4-state Order FSM**, specified **`<0.5s` VietQR Webhook + 15m Redis Lock** reconciliation, and executed **2,772+ test cases**.",
    descriptionVi:
      "Case study chuyển đổi số B2B/B2C bàn giao MVP chạy thật sau **30 ngày**: trực tiếp khảo sát As-Is / To-Be với chủ doanh nghiệp, biên soạn **57 Use Cases & 85 Business Rules**, thiết kế ERD **61 bảng PostgreSQL (`<8ms` GIN Index)** đồng bộ **1,1M+ bản ghi đấu giá VPA**, mô hình hóa vòng đời giao dịch **4-state FSM**, đặc tả luồng đối soát cọc **VietQR Webhook + khóa Redis `<0.5s`** và nghiệm thu **2.772+ ca kiểm thử**.",
    descriptionEn:
      "End-to-end B2B/B2C digital transformation case study shipped as a live MVP in **30 days**: conducted direct stakeholder As-Is/To-Be discovery, authored **57 Use Cases & 85 Business Rules**, designed a **61-table PostgreSQL ERD (`<8ms` GIN Index)** across **1.1M+ VPA auction records**, modeled a **4-state Order FSM**, specified **`<0.5s` VietQR Webhook + 15m Redis Lock** reconciliation, and executed **2,772+ test cases**.",
    techStack: [
      "57 Use Cases & 85 Business Rules",
      "4-State Order FSM & BPMN",
      "PostgreSQL ERD (61 Tables, <8ms)",
      "VietQR Webhook & Redis Lock Spec",
      "2,772+ Test Cases & User Manuals",
      ".NET 8 & React 19",
    ],
    githubUrl: "https://github.com/BienSoDep",
    liveUrl: "https://biensovip.com",
    baDocsUrl: "https://drive.google.com/drive/u/0/folders/1Co2k-tGTlGEEEJ1jY04arhtNMuqyW4gu",
    status: "Active",
    category: "ecommerce",
    tier: 1,
    challenge:
      "Chuyển đổi quy trình kinh doanh biển số sổ sách thủ công (As-Is) thành sàn giao dịch tự động (To-Be) trong đúng 30 ngày: truy vấn 1,1M+ bản ghi dưới 8ms, quản lý vòng đời FSM 4 trạng thái và đối soát cọc VietQR tức thì không bán trùng.",
    challengeVi:
      "Chuyển đổi quy trình kinh doanh biển số sổ sách thủ công (As-Is) thành sàn giao dịch tự động (To-Be) trong đúng 30 ngày: truy vấn 1,1M+ bản ghi dưới 8ms, quản lý vòng đời FSM 4 trạng thái và đối soát cọc VietQR tức thì không bán trùng.",
    challengeEn:
      "Transforming manual spreadsheet operations (As-Is) into an automated marketplace (To-Be) within a 30-day MVP window across 1.1M+ VPA auction records with sub-8ms queries and zero double-booking.",
    highlights: [
      "Khảo sát As-Is/To-Be trực tiếp với chủ doanh nghiệp, biên soạn 57 Use Cases, 85 Business Rules và bàn giao MVP chạy thật đúng hạn 30 ngày",
      "Thiết kế 61 bảng PostgreSQL với GIN & Composite Index giúp lọc đa tiêu chí trên 1,1+ triệu bản ghi từ 350ms xuống dưới 8ms",
      "Xây dựng máy trạng thái 4-state FSM, bộ quy tắc định giá từ lịch sử trúng đấu giá và đối soát cọc VietQR Webhook <0.5s + khóa Redis 15 phút",
      "Kiểm chứng chất lượng bằng 1.386 Unit Test Cases & 1.386 System Test Cases (2.772 TCs), soạn User Manuals và đào tạo nhân sự vận hành",
    ],
    highlightsVi: [
      "Khảo sát As-Is/To-Be trực tiếp với chủ doanh nghiệp, biên soạn 57 Use Cases, 85 Business Rules và bàn giao MVP chạy thật đúng hạn 30 ngày",
      "Thiết kế 61 bảng PostgreSQL với GIN & Composite Index giúp lọc đa tiêu chí trên 1,1+ triệu bản ghi từ 350ms xuống dưới 8ms",
      "Xây dựng máy trạng thái 4-state FSM, bộ quy tắc định giá từ lịch sử trúng đấu giá và đối soát cọc VietQR Webhook <0.5s + khóa Redis 15 phút",
      "Kiểm chứng chất lượng bằng 1.386 Unit Test Cases & 1.386 System Test Cases (2.772 TCs), soạn User Manuals và đào tạo nhân sự vận hành",
    ],
    highlightsEn: [
      "Conducted stakeholder As-Is/To-Be discovery, authored 57 Use Cases & 85 Business Rules, and delivered the live MVP within 30 days",
      "Designed 61 PostgreSQL tables with GIN & Composite indexing, cutting multi-filter latency across 1.1M+ VPA records from 350ms to <8ms",
      "Engineered a 4-state FSM lifecycle, auction-backed Valuation Rule Engine, and <0.5s VietQR Webhook reconciliation with 15m Redis locks",
      "Validated via 1,386 Unit Test Cases & 1,386 System Test Cases (2,772 TCs) plus end-user manuals and staff training",
    ],
    screenshots: [BiensovipShot1, BiensovipShot2, BiensovipShot3, BiensovipShot4],
  },
  {
    id: 14,
    title: "BrandHub: Hệ Thống SaaS Đa Vai Trò Quản Trị Thương Hiệu & Xuất Bản AI",
    role: "IT Business Analyst & QA/UAT Lead (Team of 5)",
    roleVi: "IT Business Analyst & Trưởng Nhóm QA/UAT (Nhóm 5 thành viên)",
    roleEn: "IT Business Analyst & QA/UAT Lead (Team of 5)",
    duration: "06/2026 – Hiện tại",
    image: BrandHubShot1,
    description:
      "Enterprise multi-role MarTech SaaS (`brandhub.id.vn`): analyzed 6 agency workflow bottlenecks to refine 109 raw requests into a **141-FR Atomic SRS** (Karl Wiegers Zero-Manage Rule), modeled **BPMN 2.0 3-step approvals** (`Package -> Campaign -> Task`), designed **Figma prototypes across Web & 79 Mobile screens**, coordinated sprints on Jira, and led **2,500+ UAT test cases + 320+ Playwright E2E suites**.",
    descriptionVi:
      "Nền tảng SaaS đa vai trò (`brandhub.id.vn`): khảo sát 6 điểm nghẽn vận hành agency để chuẩn hóa 109 yêu cầu thô thành **bộ SRS 141 chức năng nguyên tử** (Karl Wiegers Zero-Manage Rule), mô hình hóa **BPMN 2.0 phê duyệt 3 bước** (`Package -> Campaign -> Task`), thiết kế **Figma prototype cho Web & 79 màn hình Mobile**, quản lý backlog Jira và chủ trì **2.500+ ca UAT + 320+ kịch bản Playwright E2E**.",
    descriptionEn:
      "Enterprise multi-role MarTech SaaS (`brandhub.id.vn`): analyzed 6 agency workflow bottlenecks to refine 109 raw requests into a **141-FR Atomic SRS** (Karl Wiegers Zero-Manage Rule), modeled **BPMN 2.0 3-step approvals** (`Package -> Campaign -> Task`), designed **Figma prototypes across Web & 79 Mobile screens**, coordinated sprints on Jira, and led **2,500+ UAT test cases + 320+ Playwright E2E suites**.",
    techStack: [
      "141 Atomic FRs (SRS Karl Wiegers)",
      "BPMN 2.0 & Multi-Tenant RBAC",
      "Figma (Web & 79 Mobile Screens)",
      "2,500+ UAT TCs & 320+ Playwright E2E",
      "RabbitMQ DLQ & Spring Boot 3",
      "ChromaDB Brand Voice RAG",
    ],
    githubUrl: "https://github.com/BrandHubOrganization",
    liveUrl: "https://brandhub.id.vn",
    baDocsUrl: "https://drive.google.com/drive/folders/1CjfeDVfT30N12sL61ZIaIECzalY8bJIY?usp=sharing",
    status: "Active",
    category: "fullstack",
    tier: 1,
    challenge:
      "Khắc phục 6 điểm nghẽn vận hành rời rạc của agency bằng luồng phân cấp Package -> Campaign -> Task và quy trình duyệt 3 cấp, đảm bảo 0% rớt bài khi API mạng xã hội gián đoạn và kiểm soát chất lượng xuyên suốt Web cùng 79 màn hình Mobile.",
    challengeVi:
      "Khắc phục 6 điểm nghẽn vận hành rời rạc của agency bằng luồng phân cấp Package -> Campaign -> Task và quy trình duyệt 3 cấp, đảm bảo 0% rớt bài khi API mạng xã hội gián đoạn và kiểm soát chất lượng xuyên suốt Web cùng 79 màn hình Mobile.",
    challengeEn:
      "Resolving 6 agency workflow bottlenecks via a structured Package -> Campaign -> Task hierarchy and 3-step approval workflow, guaranteeing 0% publishing loss across social APIs and full traceability across Web and 79 Mobile screens.",
    highlights: [
      "Khảo sát biểu mẫu làm việc thực tế, chuyển hóa 109 yêu cầu thô thành bộ SRS 141 chức năng nguyên tử kèm BRD, BPMN 2.0, UML và Figma Prototype",
      "Thiết kế kiến trúc Microservices: Spring Cloud Gateway (JWT+Redis), business-service (Java 21), publisher-service (RabbitMQ DLQ), AI RAG (ChromaDB/Neo4j) & Edit_Video",
      "Triển khai đồng bộ Web Portal (React 19 + TypeScript), Browser Extension v1.4.0 Video Auto-Pilot và ứng dụng React Native quy mô 79 màn hình",
      "Thiết lập ma trận truy vết Spec -> Plan -> Task -> Test với 2.500+ Test Cases UAT và hơn 320 file kiểm thử tự động Playwright E2E trên CI/CD",
    ],
    highlightsVi: [
      "Khảo sát biểu mẫu làm việc thực tế, chuyển hóa 109 yêu cầu thô thành bộ SRS 141 chức năng nguyên tử kèm BRD, BPMN 2.0, UML và Figma Prototype",
      "Thiết kế kiến trúc Microservices: Spring Cloud Gateway (JWT+Redis), business-service (Java 21), publisher-service (RabbitMQ DLQ), AI RAG (ChromaDB/Neo4j) & Edit_Video",
      "Triển khai đồng bộ Web Portal (React 19 + TypeScript), Browser Extension v1.4.0 Video Auto-Pilot và ứng dụng React Native quy mô 79 màn hình",
      "Thiết lập ma trận truy vết Spec -> Plan -> Task -> Test với 2.500+ Test Cases UAT và hơn 320 file kiểm thử tự động Playwright E2E trên CI/CD",
    ],
    highlightsEn: [
      "Analyzed real operational templates to refine 109 raw requests into a 141-FR atomic SRS with BRD, BPMN 2.0, UML, and Figma prototypes",
      "Architected distributed microservices: Spring Cloud Gateway, Java 21 business-service, RabbitMQ DLQ publisher, FastAPI ChromaDB RAG, and Edit_Video",
      "Delivered a React 19 Web Portal, Browser Extension v1.4.0 Video Auto-Pilot, and a 79-screen React Native mobile application",
      "Enforced Spec -> Plan -> Task -> Test traceability across 2,500+ UAT test cases and 320+ automated Playwright E2E suites",
    ],
    screenshots: [BrandHubShot1, BrandHubShot2],
  },
  {
    id: 24,
    title: "ThreadLearn: AI Race-Condition Detector & Fix Engine (ICTA 2026)",
    role: "Research Analyst & AI Pipeline Co-Author (ICTA 2026)",
    roleVi: "Phân Tích Dữ Liệu Nghiên Cứu & Đồng Tác Giả ICTA 2026",
    roleEn: "Research Analyst & AI Pipeline Co-Author (ICTA 2026)",
    duration: "06/2026 – 07/2026",
    image: ThreadLearnShot1,
    description:
      "Applied AI research platform fine-tuning a 1.5B-parameter code model (**Qwen2.5-Coder 1.5B + QLoRA**) to detect and patch JavaScript concurrency bugs, achieving **73.3% fix accuracy** vs. **GPT-3.5-turbo's 65.0%** across 30 real-world production bugs (~125x smaller).\n\nEngineered a **Hybrid RAG pipeline (`BM25` + `esprima AST`)** over a curated **2,050-document knowledge base** to eliminate API hallucinations, deployed via **Python FastAPI, JWT, Redis, and MongoDB**. Co-authored the paper accepted at **ICTA 2026**.",
    descriptionVi:
      "Hệ thống nghiên cứu ứng dụng AI tinh chỉnh mô hình **Qwen2.5-Coder 1.5B + QLoRA** để phát hiện và sửa lỗi bất đồng bộ (race-condition) trong JavaScript, đạt độ chính xác **73,3%**, vượt **GPT-3.5-turbo (65,0%)** trên benchmark 30 lỗi thực tế dù nhỏ hơn ~125 lần.\n\nThiết kế **Hybrid RAG (`BM25` + phân tích cây cú pháp `AST`)** trên kho tri thức **2.050 tài liệu kỹ thuật** để triệt tiêu ảo giác tên hàm API, đóng gói qua **Python FastAPI, JWT, Redis, MongoDB** và đồng tác giả bài báo quốc tế **ICTA 2026**.",
    descriptionEn:
      "Applied AI research platform fine-tuning a 1.5B-parameter code model (**Qwen2.5-Coder 1.5B + QLoRA**) to detect and patch JavaScript concurrency bugs, achieving **73.3% fix accuracy** vs. **GPT-3.5-turbo's 65.0%** across 30 real-world production bugs (~125x smaller).\n\nEngineered a **Hybrid RAG pipeline (`BM25` + `esprima AST`)** over a curated **2,050-document knowledge base** to eliminate API hallucinations, deployed via **Python FastAPI, JWT, Redis, and MongoDB**. Co-authored the paper accepted at **ICTA 2026**.",
    techStack: [
      "Qwen2.5-Coder 1.5B & QLoRA",
      "Hybrid RAG (BM25 + AST)",
      "Python FastAPI",
      "Java Spring Boot",
      "ReactJS",
      "Redis & MongoDB",
      "ICTA 2026 Publication",
    ],
    githubUrl: "https://github.com/ThreadLearn/ThreadLearn_AI_Trainning",
    liveUrl: "https://threadlearn.vercel.app/",
    status: "Completed",
    category: "ai",
    tier: 1,
    challenge:
      "Các công cụ phân tích tĩnh như ESLint chỉ cảnh báo mà không tự vá lỗi race-condition, trong khi LLM thương mại cỡ lớn tốn chi phí và dễ bịa tên hàm API. Nhóm cần một mô hình 1.5B chạy nội bộ kết hợp truy xuất AST chính xác.",
    challengeVi:
      "Các công cụ phân tích tĩnh như ESLint chỉ cảnh báo mà không tự vá lỗi race-condition, trong khi LLM thương mại cỡ lớn tốn chi phí và dễ bịa tên hàm API. Nhóm cần một mô hình 1.5B chạy nội bộ kết hợp truy xuất AST chính xác.",
    challengeEn:
      "Static linters flag warnings without patching concurrency bugs, while large commercial LLMs hallucinate APIs and incur high latency. We built an offline-capable 1.5B model grounded in AST + BM25 retrieval.",
    highlights: [
      "Fine-tune mô hình Qwen2.5-Coder 1.5B bằng QLoRA đạt tỷ lệ sửa lỗi đúng 73,3% (vượt GPT-3.5-turbo 65,0%) trên benchmark 30 lỗi thực tế",
      "Chuẩn hóa kho dữ liệu 2.050 tài liệu và thiết kế Hybrid RAG (BM25 + AST Identifier Extraction) kiểm soát chất lượng đầu ra AI",
      "Triển khai microservice FastAPI (JWT, Redis, MongoDB) trả gợi ý vá lỗi thời gian thực và đồng tác giả bài báo quốc tế ICTA 2026",
    ],
    highlightsVi: [
      "Fine-tune mô hình Qwen2.5-Coder 1.5B bằng QLoRA đạt tỷ lệ sửa lỗi đúng 73,3% (vượt GPT-3.5-turbo 65,0%) trên benchmark 30 lỗi thực tế",
      "Chuẩn hóa kho dữ liệu 2.050 tài liệu và thiết kế Hybrid RAG (BM25 + AST Identifier Extraction) kiểm soát chất lượng đầu ra AI",
      "Triển khai microservice FastAPI (JWT, Redis, MongoDB) trả gợi ý vá lỗi thời gian thực và đồng tác giả bài báo quốc tế ICTA 2026",
    ],
    highlightsEn: [
      "Fine-tuned Qwen2.5-Coder 1.5B with QLoRA to 73.3% patch accuracy, outperforming GPT-3.5-turbo (65.0%) on 30 real npm concurrency bugs",
      "Structured a 2,050-document corpus and built a Hybrid RAG (BM25 + AST identifier tokenizer) + static analyzer to prevent hallucinations",
      "Deployed a real-time FastAPI microservice (JWT, Redis, MongoDB) and co-authored the accepted ICTA 2026 conference paper",
    ],
    screenshots: [ThreadLearnShot1, ThreadLearnShot2],
  },
  {
    id: 11,
    title: "The MC Hub: Nền Tảng Luyện Giọng Nói & Đánh Giá Âm Học AI",
    role: "Product Business Analyst & Team Lead (Team of 6)",
    roleVi: "Product Business Analyst & Trưởng Nhóm (Nhóm 6 thành viên)",
    roleEn: "Product Business Analyst & Team Lead (Team of 6)",
    duration: "01/2026 – 11/2026",
    image: McHubShot1,
    description:
      "Commercial EdTech SaaS that onboarded **87 professional MCs** and generated **20 paid subscriptions** in month 1: conducted domain discovery with professional MCs, authored **116 Atomic FRs SRS** and **139 Visual Paradigm UML diagrams**, defined a calibrated **5-Pillar Scoring Rubric** from 10 acoustic DSP metrics, and scoped **69 user screens** across Basic/Full subscription tiers.",
    descriptionVi:
      "Nền tảng EdTech SaaS thu hút **87 MC chuyên nghiệp** và **20 giao dịch thuê bao trả phí** ngay tháng đầu ra mắt: trực tiếp khảo sát chuyên gia MC, biên soạn **116 Atomic FRs SRS** kèm **139 sơ đồ UML trên Visual Paradigm**, định nghĩa **ma trận chấm điểm 5 trụ cột** từ 10 chỉ số âm học DSP và đặc tả **69 màn hình người dùng** theo 2 gói thuê bao.",
    descriptionEn:
      "Commercial EdTech SaaS that onboarded **87 professional MCs** and generated **20 paid subscriptions** in month 1: conducted domain discovery with professional MCs, authored **116 Atomic FRs SRS** and **139 Visual Paradigm UML diagrams**, defined a calibrated **5-Pillar Scoring Rubric** from 10 acoustic DSP metrics, and scoped **69 user screens** across Basic/Full subscription tiers.",
    techStack: [
      "116 Atomic FRs (Karl Wiegers SRS)",
      "139 Visual Paradigm UML Diagrams",
      "5-Pillar Scoring Rubric (10 DSP Metrics)",
      "69 UI Screens & Subscription Tiers",
      "Spring Boot 3.3 & MongoDB",
      "Faster-Whisper & Python FastAPI",
    ],
    githubUrl: "https://github.com/The-MC-Hub",
    liveUrl: "https://mc-voice-training.vercel.app/",
    status: "Active",
    category: "fullstack",
    tier: 1,
    challenge:
      "Đưa nền tảng luyện giọng từ con số 0 ra thị trường trong 6 tháng cùng nhóm 6 kỹ sư, giải quyết bài toán chấm điểm 10 chỉ số âm học DSP thích ứng riêng theo dải giọng nam/nữ của từng học viên.",
    challengeVi:
      "Đưa nền tảng luyện giọng từ con số 0 ra thị trường trong 6 tháng cùng nhóm 6 kỹ sư, giải quyết bài toán chấm điểm 10 chỉ số âm học DSP thích ứng riêng theo dải giọng nam/nữ của từng học viên.",
    challengeEn:
      "Taking a commercial AI voice coaching platform from zero to paid launch in 6 months with a 6-engineer team, calibrating 10 acoustic DSP metrics per speaker baseline.",
    highlights: [
      "Thu hút 87 người dùng MC và 20 giao dịch trả phí gói Basic/Full ngay trong tháng đầu tiên vận hành",
      "Xây dựng 10-Metric Acoustic DSP & Whisper Engine đo F0, HNR, Jitter, Shimmer, Timbre, Pauses, WPM và Filler Words",
      "Phát triển 47 REST Controllers, 51 MongoDB Collections và 69 màn hình React 19 phục vụ 101 bài luyện tập & 4 khóa học",
      "Biên soạn 116 Atomic Functional Requirements (chuẩn Karl Wiegers) và 139 sơ đồ UML trên Visual Paradigm",
    ],
    highlightsVi: [
      "Thu hút 87 người dùng MC và 20 giao dịch trả phí gói Basic/Full ngay trong tháng đầu tiên vận hành",
      "Xây dựng 10-Metric Acoustic DSP & Whisper Engine đo F0, HNR, Jitter, Shimmer, Timbre, Pauses, WPM và Filler Words",
      "Phát triển 47 REST Controllers, 51 MongoDB Collections và 69 màn hình React 19 phục vụ 101 bài luyện tập & 4 khóa học",
      "Biên soạn 116 Atomic Functional Requirements (chuẩn Karl Wiegers) và 139 sơ đồ UML trên Visual Paradigm",
    ],
    highlightsEn: [
      "Onboarded 87 professional MCs with 20 paid Basic/Full subscriptions in the first month of launch",
      "Engineered a 10-Metric Acoustic DSP & Whisper pipeline measuring F0, HNR, Jitter, Shimmer, Timbre, Pauses, WPM, and Filler Words",
      "Built 47 REST Controllers, 51 MongoDB Collections, and 69 React 19 screens powering 101 exercises and 4 structured courses",
      "Authored 116 Atomic Functional Requirements (Karl Wiegers) and 139 Visual Paradigm UML diagrams",
    ],
    screenshots: [McHubShot1, McHubShot2, McHubShot3],
  },
  {
    id: 1,
    title: "Job Finder: Nền Tảng Tuyển Dụng & Chấm Khớp CV Bằng AI (3-Tier)",
    role: "Business Analyst & Backend Coordinator (Team of 6)",
    roleVi: "Business Analyst & Điều Phối Backend (Nhóm 6 thành viên)",
    roleEn: "Business Analyst & Backend Coordinator (Team of 6)",
    duration: "05/2025 – 11/2026",
    image: JobFinderShot2,
    description:
      "3-actor recruitment platform (`Candidate`, `Employer`, `Admin`): authored **56 Atomic FRs SRS** across 11 functional modules, modeled **33 relational MySQL entities**, specified **PayOS HMAC-SHA256 VIP billing** workflows, and defined AI CV–JD matching criteria (`BERT + Gemini 1.5 Flash`) alongside `Elasticsearch 8.x` search.",
    descriptionVi:
      "Nền tảng tuyển dụng 3 nhóm tác nhân (`Ứng viên`, `Nhà tuyển dụng`, `Quản trị viên`): trực tiếp biên soạn **56 Atomic FRs SRS** trên 11 phân hệ nghiệp vụ, thiết kế ERD **33 bảng MySQL**, đặc tả luồng thanh toán gói đăng tin VIP qua **PayOS Webhook (HMAC-SHA256)** và tiêu chí chấm độ khớp CV – JD bằng AI (`BERT + Gemini 1.5 Flash`).",
    descriptionEn:
      "3-actor recruitment platform (`Candidate`, `Employer`, `Admin`): authored **56 Atomic FRs SRS** across 11 functional modules, modeled **33 relational MySQL entities**, specified **PayOS HMAC-SHA256 VIP billing** workflows, and defined AI CV–JD matching criteria (`BERT + Gemini 1.5 Flash`) alongside `Elasticsearch 8.x` search.",
    techStack: [
      "56 Atomic FRs (11 SRS Modules)",
      "MySQL ERD (33 Entities)",
      "PayOS VIP Billing Workflow",
      "AI CV–JD Matching Spec",
      "Java Spring Boot 3 & Elasticsearch",
      "React 18 & Mantine v8",
    ],
    githubUrl: "https://github.com/SWPGr",
    liveUrl: "https://fe-jobfinder.vercel.app/",
    status: "Active",
    category: "fullstack",
    tier: 2,
    challenge:
      "Kết nối đồng bộ 3 phân hệ (Spring Boot, React, FastAPI AI) cho 3 vai trò Candidate, Employer và Admin, tích hợp tìm kiếm toàn văn Elasticsearch và đối soát gói đăng tin VIP qua PayOS.",
    challengeVi:
      "Kết nối đồng bộ 3 phân hệ (Spring Boot, React, FastAPI AI) cho 3 vai trò Candidate, Employer và Admin, tích hợp tìm kiếm toàn văn Elasticsearch và đối soát gói đăng tin VIP qua PayOS.",
    challengeEn:
      "Orchestrating a 3-tier architecture across Candidate, Employer, and Admin roles with Elasticsearch full-text search, AI resume scoring, and automated PayOS VIP billing.",
    highlights: [
      "Thiết kế Backend Spring Boot 3 với 31 REST Controllers, 43 Services, 33 JPA Entities trên MySQL và tìm kiếm toàn văn Elasticsearch 8.x",
      "Tích hợp Microservice AI (FastAPI + PyTorch BERT & Gemini 1.5 Flash) bóc tách CV và chấm điểm độ tương thích với JD",
      "Xây dựng thanh toán gói VIP tự động qua PayOS Webhook (HMAC-SHA256) và trình tạo CV trực tuyến bằng TipTap",
      "Biên soạn bộ đặc tả SRS gồm 56 Atomic Functional Requirements theo chuẩn Karl Wiegers 3rd Edition",
    ],
    highlightsVi: [
      "Thiết kế Backend Spring Boot 3 với 31 REST Controllers, 43 Services, 33 JPA Entities trên MySQL và tìm kiếm toàn văn Elasticsearch 8.x",
      "Tích hợp Microservice AI (FastAPI + PyTorch BERT & Gemini 1.5 Flash) bóc tách CV và chấm điểm độ tương thích với JD",
      "Xây dựng thanh toán gói VIP tự động qua PayOS Webhook (HMAC-SHA256) và trình tạo CV trực tuyến bằng TipTap",
      "Biên soạn bộ đặc tả SRS gồm 56 Atomic Functional Requirements theo chuẩn Karl Wiegers 3rd Edition",
    ],
    highlightsEn: [
      "Architected the Spring Boot 3 backend with 31 Controllers, 43 Services, 33 MySQL Entities, and Elasticsearch 8.x search",
      "Integrated a Python FastAPI + PyTorch BERT & Gemini 1.5 Flash microservice for automated CV parsing and JD fit scoring",
      "Implemented HMAC-SHA256 verified PayOS VIP billing webhooks and an interactive TipTap CV builder",
      "Authored 56 Atomic Functional Requirements (FR-01 to FR-56) following Karl Wiegers 3rd Edition",
    ],
    screenshots: [JobFinderShot2, JobFinderShot1, JobFinderLogoShot],
  },
  {
    id: 30,
    title: "Hệ Sinh Thái 12 Game 3D Tương Tác TikTok Live Thời Gian Thực",
    role: "Product Analyst & Realtime Analytics Lead",
    roleVi: "Product Analyst & Phụ Trách Hệ Thống Báo Cáo Thời Gian Thực",
    roleEn: "Product Analyst & Realtime Analytics Lead",
    duration: "10/2026 – 11/2026",
    image: TikTokLive3DShot,
    description:
      "Real-time **12-game vertical 9:16 Three.js / WebGL TikTok Live suite** controlled from a central **Master Admin (`AdminTong`)** dashboard (`Node.js`, `Express`, `Socket.IO`, `MongoDB`, **21 ApexCharts**), validated by **193/193 passing automated tests**.",
    descriptionVi:
      "Hệ sinh thái **12 trò chơi 3D màn hình dọc 9:16 tương tác trực tiếp với sóng TikTok Livestream** thông qua bảng điều khiển trung tâm **`AdminTong`** (`Node.js`, `Express`, `Socket.IO`, `MongoDB`, **21 biểu đồ ApexCharts**), vượt qua **193/193 bài kiểm thử tự động**.",
    descriptionEn:
      "Real-time **12-game vertical 9:16 Three.js / WebGL TikTok Live suite** controlled from a central **Master Admin (`AdminTong`)** dashboard (`Node.js`, `Express`, `Socket.IO`, `MongoDB`, **21 ApexCharts**), validated by **193/193 passing automated tests**.",
    techStack: [
      "Three.js / WebGL 3D (9:16)",
      "Node.js & Express",
      "Socket.IO Realtime",
      "tiktok-live-connector",
      "MongoDB",
      "ApexCharts (21 Charts)",
      "Vitest (193/193 Pass)",
    ],
    githubUrl: "https://github.com/trung2605/cungchuaonline",
    liveUrl: "#",
    status: "Active",
    category: "fullstack",
    tier: 2,
    challenge:
      "Xử lý hàng trăm sự kiện quà tặng và bình luận TikTok Live mỗi giây mà vẫn giữ ổn định khung hình 3D 60FPS, hàng đợi giọng đọc AI TTS tiếng Việt không chồng chéo và thống kê doanh thu xu tập trung.",
    challengeVi:
      "Xử lý hàng trăm sự kiện quà tặng và bình luận TikTok Live mỗi giây mà vẫn giữ ổn định khung hình 3D 60FPS, hàng đợi giọng đọc AI TTS tiếng Việt không chồng chéo và thống kê doanh thu xu tập trung.",
    challengeEn:
      "Processing hundreds of TikTok Live gift and comment events per second at 60FPS WebGL without overlapping Vietnamese TTS voiceovers, governed by a unified analytics dashboard.",
    highlights: [
      "Xây dựng Master Admin (AdminTong) tích hợp MongoDB và 21 biểu đồ ApexCharts giám sát doanh thu/tương tác của cả 12 game",
      "Phát triển Cúng Chùa Online 3D (hàng đợi FIFO 50 dải lụa, 6 bậc lễ vật, Web Audio API + AI TTS) và Cuộc Đua Kỳ Thú 3D",
      "Hoàn thiện bộ 10 Mini-Game 3D khung dọc 9:16 tối ưu cho OBS / TikTok Live Studio, đạt 193/193 bài test Vitest & Supertest",
    ],
    highlightsVi: [
      "Xây dựng Master Admin (AdminTong) tích hợp MongoDB và 21 biểu đồ ApexCharts giám sát doanh thu/tương tác của cả 12 game",
      "Phát triển Cúng Chùa Online 3D (hàng đợi FIFO 50 dải lụa, 6 bậc lễ vật, Web Audio API + AI TTS) và Cuộc Đua Kỳ Thú 3D",
      "Hoàn thiện bộ 10 Mini-Game 3D khung dọc 9:16 tối ưu cho OBS / TikTok Live Studio, đạt 193/193 bài test Vitest & Supertest",
    ],
    highlightsEn: [
      "Built Master Admin (AdminTong) with MongoDB and 21 real-time ApexCharts tracking gift revenue and viewer telemetry across 12 games",
      "Engineered Cúng Chùa Online 3D (50-ribbon FIFO queue, procedural Web Audio SFX, Vietnamese AI TTS) and Cuộc Đua Kỳ Thú 3D",
      "Delivered 10 additional 9:16 vertical 3D mini-games for OBS / TikTok Live Studio with 193/193 passing Vitest & Supertest checks",
    ],
    screenshots: [TikTokLive3DShot],
  },
  {
    id: 18,
    title: "FU_DOC_WEB: Nền Tảng Học Liệu, Marketplace & Ôn Thi AI Đại Học FPT",
    role: "Product Analyst & Full-Stack Lead",
    roleVi: "Phân Tích Sản Phẩm EdTech & Trưởng Nhóm Phát Triển",
    roleEn: "Product Analyst & Full-Stack Lead",
    duration: "03/2026 – 11/2026",
    image: FuDocWebShot,
    description:
      "Full-stack EdTech & document marketplace platform for FPT University students (**Java 17/21 Spring Boot 3 + MongoDB + JWT** & **React 18 + TypeScript + TanStack Query**).\n\nFeatures **Course Marketplace**, **LessonBank**, **Active Flashcards**, **Community Discussion Threads**, **AI Study Tutor Panels**, and an automated **Node.js Markdown/Quiz Seeding Engine** covering IT & BA curricula (`SWD392`, `PRM393`, `PMG201c`, `BA-INTERVIEW`).",
    descriptionVi:
      "Nền tảng học liệu số, Marketplace khóa học và ôn thi trắc nghiệm dành cho sinh viên Đại học FPT (**Spring Boot 3 + MongoDB + JWT** kết hợp **React 18 + TypeScript + TanStack Query**).\n\nTích hợp **Course Marketplace**, **LessonBank**, **Flashcards chủ động**, **Diễn đàn thảo luận**, **Trợ lý học tập AI**, cùng **Node.js Seeder Engine** tự động nạp giáo trình Markdown và ngân hàng câu hỏi các môn CNTT & BA (`SWD392`, `PRM393`, `PMG201c`, `BA-INTERVIEW`).",
    descriptionEn:
      "Full-stack EdTech & document marketplace platform for FPT University students (**Java 17/21 Spring Boot 3 + MongoDB + JWT** & **React 18 + TypeScript + TanStack Query**).\n\nFeatures **Course Marketplace**, **LessonBank**, **Active Flashcards**, **Community Discussion Threads**, **AI Study Tutor Panels**, and an automated **Node.js Markdown/Quiz Seeding Engine** covering IT & BA curricula (`SWD392`, `PRM393`, `PMG201c`, `BA-INTERVIEW`).",
    techStack: [
      "Java Spring Boot 3",
      "MongoDB & Spring Security JWT",
      "React 18 & TypeScript",
      "TanStack Query",
      "Node.js Curriculum Seeder",
      "Monaco Editor & Mermaid",
    ],
    githubUrl: "https://github.com/FU-DOC-WEB",
    liveUrl: "#",
    status: "Active",
    category: "fullstack",
    tier: 2,
    challenge:
      "Tập trung hóa kho giáo trình, ngân hàng đề trắc nghiệm và bộ thẻ ôn tập chuyên ngành CNTT/BA của sinh viên FPT trên một nền tảng có tốc độ tải nhanh, không gặp lỗi N+1 query và tự động hóa khâu nhập liệu chương mục.",
    challengeVi:
      "Tập trung hóa kho giáo trình, ngân hàng đề trắc nghiệm và bộ thẻ ôn tập chuyên ngành CNTT/BA của sinh viên FPT trên một nền tảng có tốc độ tải nhanh, không gặp lỗi N+1 query và tự động hóa khâu nhập liệu chương mục.",
    challengeEn:
      "Centralizing FPT University IT and BA study materials, mock exams, and flashcards with automated curriculum ingestion and N+1-free MongoDB query performance.",
    highlights: [
      "Thiết kế RESTful API phân tầng (/api/public, /api/auth, /api/admin) trên Spring Boot 3 + MongoDB kèm Spring Cache và xác thực JWT",
      "Xây dựng Node.js Seeder Engine tự động bóc tách giáo trình Markdown phân cấp và ngân hàng câu hỏi (gồm cả khóa BA-INTERVIEW)",
      "Hoàn thiện giao diện Warm-Canvas Editorial trên React 18 + TypeScript: Marketplace, LessonBank, Flashcards, Notes và AI Study Panels",
    ],
    highlightsVi: [
      "Thiết kế RESTful API phân tầng (/api/public, /api/auth, /api/admin) trên Spring Boot 3 + MongoDB kèm Spring Cache và xác thực JWT",
      "Xây dựng Node.js Seeder Engine tự động bóc tách giáo trình Markdown phân cấp và ngân hàng câu hỏi (gồm cả khóa BA-INTERVIEW)",
      "Hoàn thiện giao diện Warm-Canvas Editorial trên React 18 + TypeScript: Marketplace, LessonBank, Flashcards, Notes và AI Study Panels",
    ],
    highlightsEn: [
      "Built layered Spring Boot 3 + MongoDB REST APIs (/api/public, /api/auth, /api/admin) with JWT security, caching, and N+1 query elimination",
      "Engineered an automated Node.js Seeder parsing hierarchical Markdown textbooks and exam banks (including BA-INTERVIEW prep)",
      "Designed a Warm-Canvas Editorial React 18 + TypeScript UI spanning Course Marketplace, LessonBank, Flashcards, Notes, and AI Tutor panels",
    ],
    screenshots: [FuDocWebShot],
  },
  {
    id: 31,
    title: "SynapForge Solutions Portal & Đặc Tả Nền Tảng Phim AI (8 Sprints)",
    role: "IT Business Analyst & Product Scope Lead",
    roleVi: "IT Business Analyst & Phụ Trách Bóc Tách Phạm Vi Dự Án",
    roleEn: "IT Business Analyst & Product Scope Lead",
    duration: "04/2026 – Hiện tại",
    image: SynapForgeArchShot,
    description:
      "Official engineering portal of **SynapForge Solutions (`synapforge.id.vn`)**: interactive scope & effort estimator across **13 reusable SaaS modules**, client handover workflows, and an **8-Sprint AI Film & FFmpeg HLS Multi-Bitrate Streaming** specification.",
    descriptionVi:
      "Cổng thông tin giải pháp phần mềm của **SynapForge Solutions (`synapforge.id.vn`)**: công cụ bóc tách phạm vi & ước lượng chi phí trên **13 module SaaS tái sử dụng**, quy trình nghiệm thu bàn giao, cùng bộ đặc tả **8 Sprint cho Nền tảng Sản xuất & Phát hành Phim AI (FFmpeg HLS)**.",
    descriptionEn:
      "Official engineering portal of **SynapForge Solutions (`synapforge.id.vn`)**: interactive scope & effort estimator across **13 reusable SaaS modules**, client handover workflows, and an **8-Sprint AI Film & FFmpeg HLS Multi-Bitrate Streaming** specification.",
    techStack: [
      "React 19 & Vite",
      "Tailwind CSS 4",
      "Cloudinary CDN SDK",
      "FFmpeg HLS Architecture",
      "PayOS / VietQR Billing",
      "Modular WBS & Estimation",
    ],
    githubUrl: "https://github.com/SynapForge/SynapForge_LandingPage",
    liveUrl: "https://www.synapforge.id.vn",
    status: "Active",
    category: "ai",
    tier: 2,
    challenge:
      "Chuẩn hóa quy trình tư vấn phạm vi dự án, ước lượng Manday minh bạch từ 13 module phần mềm sẵn có và đặc tả kiến trúc streaming đa luồng cho nền tảng phim AI.",
    challengeVi:
      "Chuẩn hóa quy trình tư vấn phạm vi dự án, ước lượng Manday minh bạch từ 13 module phần mềm sẵn có và đặc tả kiến trúc streaming đa luồng cho nền tảng phim AI.",
    challengeEn:
      "Standardizing modular SaaS scope estimation across 13 reusable engineering blocks while specifying an 8-sprint AI filmmaking and HLS streaming architecture.",
    highlights: [
      "Vận hành cổng giải pháp SynapForge Solutions tại synapforge.id.vn với công cụ cấu hình tính năng và báo giá minh bạch theo giai đoạn",
      "Chuẩn hóa 13 module SaaS cốt lõi (RBAC, VietQR Webhook, Redis Lock, AI RAG Chatbot, Audit Trail) rút ngắn 40% thời gian triển khai MVP",
      "Thiết kế kiến trúc 8 Sprint cho AI Film Platform: LLM Scriptwriting, Character Sheet Consistency, FFmpeg HLS Adaptive Streaming & Signed URLs",
    ],
    highlightsVi: [
      "Vận hành cổng giải pháp SynapForge Solutions tại synapforge.id.vn với công cụ cấu hình tính năng và báo giá minh bạch theo giai đoạn",
      "Chuẩn hóa 13 module SaaS cốt lõi (RBAC, VietQR Webhook, Redis Lock, AI RAG Chatbot, Audit Trail) rút ngắn 40% thời gian triển khai MVP",
      "Thiết kế kiến trúc 8 Sprint cho AI Film Platform: LLM Scriptwriting, Character Sheet Consistency, FFmpeg HLS Adaptive Streaming & Signed URLs",
    ],
    highlightsEn: [
      "Launched synapforge.id.vn featuring interactive phased scope configuration and transparent man-day estimation",
      "Standardized 13 reusable SaaS modules (RBAC, VietQR Webhooks, Redis Locks, AI RAG, Audit Logs), cutting MVP delivery time by 40%",
      "Authored an 8-sprint AI Film Platform architecture covering LLM scriptwriting, character consistency, and FFmpeg HLS adaptive streaming",
    ],
    screenshots: [SynapForgeArchShot],
  },
  {
    id: 13,
    title: "AgriLink: Sàn Giao Dịch Nông Sản Đa Nền Tảng (Web & Mobile)",
    role: "Business & System Analyst · Full-Stack Member",
    roleVi: "Phân Tích Nghiệp Vụ Sàn B2B & Phát Triển Đa Nền Tảng",
    roleEn: "Business & System Analyst · Full-Stack Member",
    duration: "01/2025 – 09/2026",
    image: AgriLinkShot1,
    description:
      "Multi-role agricultural B2B/B2C marketplace connecting farmers, suppliers, and buyers across **Flutter** mobile (`Express.js + MongoDB`) and an expanded **Next.js + TypeScript + NestJS/TypeORM** web platform with **Mapbox** regional farm mapping.",
    descriptionVi:
      "Sàn thương mại nông sản đa vai trò kết nối nông dân, nhà cung cấp và người mua trên cả ứng dụng di động **Flutter** (`Express.js + MongoDB`) lẫn nền tảng web mở rộng **Next.js + TypeScript + NestJS/TypeORM** tích hợp bản đồ vùng trồng **Mapbox**.",
    descriptionEn:
      "Multi-role agricultural B2B/B2C marketplace connecting farmers, suppliers, and buyers across **Flutter** mobile (`Express.js + MongoDB`) and an expanded **Next.js + TypeScript + NestJS/TypeORM** web platform with **Mapbox** regional farm mapping.",
    techStack: [
      "Next.js & TypeScript",
      "NestJS & TypeORM",
      "Flutter Mobile",
      "Express.js & MongoDB",
      "TanStack Query",
      "Mapbox / d3-geo",
    ],
    githubUrl: "https://github.com/AgriLinkVN/agrilink-backend",
    liveUrl: "#",
    status: "Completed",
    category: "ecommerce",
    tier: 2,
    challenge:
      "Mở rộng đồ án di động ban đầu thành kiến trúc thương mại điện tử đa nền tảng (Web + Mobile) có phân quyền Buyer / Seller / Admin và bản đồ truy xuất vùng nông sản trực quan.",
    challengeVi:
      "Mở rộng đồ án di động ban đầu thành kiến trúc thương mại điện tử đa nền tảng (Web + Mobile) có phân quyền Buyer / Seller / Admin và bản đồ truy xuất vùng nông sản trực quan.",
    challengeEn:
      "Evolving a mobile prototype into a multi-platform B2B/B2C agricultural marketplace with strict Buyer/Seller/Admin RBAC and geospatial farm mapping.",
    highlights: [
      "Phát triển ứng dụng di động Flutter kết nối REST API Express.js/MongoDB xác thực JWT cho nông dân và thương lái",
      "Nâng cấp lên kiến trúc Web Next.js + TypeScript (Radix UI, TanStack Query, Sentry, bản đồ Mapbox) cùng tầng dịch vụ NestJS + TypeORM",
      "Xây dựng Dashboard phân tích doanh thu mùa vụ và hoàn thiện đề án mô hình kinh doanh sàn nông sản",
    ],
    highlightsVi: [
      "Phát triển ứng dụng di động Flutter kết nối REST API Express.js/MongoDB xác thực JWT cho nông dân và thương lái",
      "Nâng cấp lên kiến trúc Web Next.js + TypeScript (Radix UI, TanStack Query, Sentry, bản đồ Mapbox) cùng tầng dịch vụ NestJS + TypeORM",
      "Xây dựng Dashboard phân tích doanh thu mùa vụ và hoàn thiện đề án mô hình kinh doanh sàn nông sản",
    ],
    highlightsEn: [
      "Built the Flutter mobile app backed by JWT-secured Express.js/MongoDB APIs for farm listings and order tracking",
      "Expanded into a Next.js + TypeScript web portal (Radix UI, TanStack Query, Mapbox farm mapping) with a NestJS + TypeORM backend",
      "Delivered multi-role analytics dashboards and a complete startup business proposal",
    ],
    screenshots: [AgriLinkShot1, AgriLinkShot2],
  },
  {
    id: 3,
    title: "The Dreamers Organization: Nền Tảng Quản Trị & Giáo Dục Thiện Nguyện",
    role: "Project Lead & Operations Coordinator (30+ Volunteers)",
    roleVi: "Trưởng Dự Án & Điều Phối Vận Hành (30+ Tình nguyện viên)",
    roleEn: "Project Lead & Operations Coordinator (30+ Volunteers)",
    duration: "06/2024 – Hiện tại",
    image: DreamersShot1,
    description:
      "Student-led charity & technology literacy organization (**30+ active volunteers**) delivering free coding (`Scratch`), math, English, and communication classes to underprivileged children in Da Nang, supported by a custom **Java Spring Boot** member & event portal.",
    descriptionVi:
      "Tổ chức thiện nguyện giáo dục công nghệ quy tụ **hơn 30 tình nguyện viên sinh viên**, trực tiếp giảng dạy miễn phí Tin học (`Scratch`), Toán, Tiếng Anh và kỹ năng giao tiếp cho trẻ em mồ côi tại Đà Nẵng, đi kèm nền tảng quản lý thành viên/sự kiện bằng **Java Spring Boot**.",
    descriptionEn:
      "Student-led charity & technology literacy organization (**30+ active volunteers**) delivering free coding (`Scratch`), math, English, and communication classes to underprivileged children in Da Nang, supported by a custom **Java Spring Boot** member & event portal.",
    techStack: [
      "Java Spring Boot",
      "ReactJS",
      "Project Management",
      "Team Leadership (30+ Members)",
      "Community Tech Education",
    ],
    githubUrl: "https://github.com/trung2605/the_dreamers_backend",
    liveUrl: "https://www.facebook.com/TheDreamers8900/",
    status: "Completed",
    category: "ngo",
    tier: 2,
    challenge:
      "Duy trì bền vững đội ngũ hơn 30 tình nguyện viên qua nhiều học kỳ, minh bạch hóa tài chính gây quỹ và chuẩn hóa giáo trình dạy tin học cơ bản cho trẻ em từ 8–15 tuổi.",
    challengeVi:
      "Duy trì bền vững đội ngũ hơn 30 tình nguyện viên qua nhiều học kỳ, minh bạch hóa tài chính gây quỹ và chuẩn hóa giáo trình dạy tin học cơ bản cho trẻ em từ 8–15 tuổi.",
    challengeEn:
      "Sustaining a 30+ volunteer organization across semesters with transparent fundraising governance, structured kids' coding curricula, and digitized member records.",
    highlights: [
      "Sáng lập, tuyển dụng và điều hành hơn 30 tình nguyện viên triển khai các dự án dài hạn (Dream High, Tết Hy Vọng, Đêm nhạc gây quỹ)",
      "Trực tiếp biên soạn giáo trình và đứng lớp dạy Tin học cơ bản, Toán, Tiếng Anh tại Mái ấm Hoa Mai và khu vực miền Trung",
      "Phát triển hệ thống web (Java Spring Boot + React) lưu trữ hồ sơ thành viên, lịch trình chiến dịch và báo cáo thu chi minh bạch",
    ],
    highlightsVi: [
      "Sáng lập, tuyển dụng và điều hành hơn 30 tình nguyện viên triển khai các dự án dài hạn (Dream High, Tết Hy Vọng, Đêm nhạc gây quỹ)",
      "Trực tiếp biên soạn giáo trình và đứng lớp dạy Tin học cơ bản, Toán, Tiếng Anh tại Mái ấm Hoa Mai và khu vực miền Trung",
      "Phát triển hệ thống web (Java Spring Boot + React) lưu trữ hồ sơ thành viên, lịch trình chiến dịch và báo cáo thu chi minh bạch",
    ],
    highlightsEn: [
      "Founded and directed a 30+ student volunteer team executing flagship programs (Dream High, Tet Hy Vong, Charity Music Concert)",
      "Designed curricula and taught foundational computing (Scratch), math, and communication workshops at local orphanages",
      "Built a Java Spring Boot + React web portal digitizing member onboarding, event histories, and transparent fundraising logs",
    ],
    screenshots: [DreamersShot1, DreamersShot2],
  },
];

// ============================================================================
// CURATED HIGH-SIGNAL CERTIFICATIONS (18 VERIFIED CREDENTIALS)
// Filtered out introductory micro-courses & non-technical filler.
// ============================================================================
export const certificates = [
  {
    id: 1,
    category: "Language",
    name: "IELTS Academic 6.0 (CEFR B2)",
    issuer: "IDP Education / British Council",
    year: "2026",
    dateIssued: "04/2026",
    image: IELTSRealImage,
    description:
      "Achieved **IELTS Academic 6.0** (Reading 6.5, Speaking 6.0 · CEFR B2), enabling fast comprehension of international API specs and authoring bilingual BRD, SRS, User Stories, and Test Cases.",
    descriptionVi:
      "Đạt chứng chỉ quốc tế **IELTS Academic 6.0** (Reading 6.5, Speaking 6.0 · CEFR B2) do IDP cấp tháng 04/2026 — trực tiếp đọc hiểu tài liệu kỹ thuật quốc tế và biên soạn trọn bộ BRD, SRS, User Stories, Test Cases bằng Tiếng Anh.",
    descriptionEn:
      "Achieved **IELTS Academic 6.0** (Reading 6.5, Speaking 6.0 · CEFR B2), enabling fast comprehension of international API specs and authoring bilingual BRD, SRS, User Stories, and Test Cases.",
  },
  {
    id: 46,
    category: "Event",
    name: "Winner (1st Place) — Hackathon Computer Vision 2026",
    issuer: "Singapore Institute of Technology (SIT) × FPT University",
    year: "2026",
    dateIssued: "08/2026",
    image: HackathonCVImage,
    description:
      "Awarded **First Place** at the international **Hackathon Computer Vision 2026** organized by **Singapore Institute of Technology (SIT)** and FPT University (`06/08/2026`).",
    descriptionVi:
      "Chứng nhận **Quán quân (Giải Nhất)** cuộc thi quốc tế **Hackathon Computer Vision 2026** do Viện Công nghệ Singapore (**SIT Singapore**) phối hợp cùng Đại học FPT tổ chức (`06/08/2026`).",
    descriptionEn:
      "Awarded **First Place** at the international **Hackathon Computer Vision 2026** organized by **Singapore Institute of Technology (SIT)** and FPT University (`06/08/2026`).",
  },
  {
    id: 29,
    category: "Other",
    name: "On-the-Job Training (Software Engineering Intern)",
    issuer: "FPT Software (FSoft Miền Trung) & FPT University",
    year: "2026",
    dateIssued: "01/2026",
    image: FsoftOJTImage,
    description:
      "Certified distinction completion of the enterprise **On-the-Job Training (OJT)** software engineering internship at **FPT Software** (08/2025 – 12/2025).",
    descriptionVi:
      "Chứng nhận hoàn thành xuất sắc kỳ thực tập doanh nghiệp **On-the-Job Training (OJT)** vị trí Kỹ sư Phần mềm tại **FPT Software Miền Trung** (08/2025 – 12/2025).",
    descriptionEn:
      "Certified distinction completion of the enterprise **On-the-Job Training (OJT)** software engineering internship at **FPT Software** (08/2025 – 12/2025).",
  },
  {
    id: 47,
    category: "Event",
    name: "Honorable Student of the Semester (Sinh Viên Giỏi)",
    issuer: "FPT University",
    year: "2026",
    dateIssued: "06/2026",
    image: CertOfMeritImage,
    description:
      "Awarded **Honorable Student of the Semester** by FPT University in recognition of high academic GPA (`3.4/4.0`) and engineering competition achievements.",
    descriptionVi:
      "Giấy khen **Sinh viên Giỏi học kỳ** của Trường Đại học FPT ghi nhận thành tích học tập xuất sắc (**GPA tích lũy 3.4/4.0**) và đóng góp nghiên cứu khoa học.",
    descriptionEn:
      "Awarded **Honorable Student of the Semester** by FPT University in recognition of high academic GPA (`3.4/4.0`) and engineering competition achievements.",
  },
  {
    id: 2,
    category: "Event",
    name: "International Student Mobility Programme",
    issuer: "TAR UMT University, Kuala Lumpur, Malaysia",
    year: "2023",
    dateIssued: "12/2023",
    image: MalaysiaMemory,
    description:
      "Completed the **International Inbound Mobility Programme** at **Tunku Abdul Rahman University of Management and Technology (TAR UMT)** in Kuala Lumpur, Malaysia.",
    descriptionVi:
      "Chứng nhận hoàn thành chương trình **Du học chuyển tiếp & Trao đổi Sinh viên Quốc tế** tại **Đại học TAR UMT**, Kuala Lumpur, Malaysia (`12/2023`).",
    descriptionEn:
      "Completed the **International Inbound Mobility Programme** at **Tunku Abdul Rahman University of Management and Technology (TAR UMT)** in Kuala Lumpur, Malaysia.",
  },
  {
    id: 30,
    category: "Technology",
    name: "Generative AI Applications with RAG and LangChain",
    issuer: "IBM – Coursera",
    year: "2026",
    dateIssued: "07/2026",
    image: IBMRAGLangChainImage,
    description:
      "IBM professional project credential covering **Retrieval-Augmented Generation (RAG)**, vector indexing, and **LangChain** pipeline engineering.",
    descriptionVi:
      "Chứng chỉ dự án chuyên sâu của **IBM** trên Coursera về xây dựng ứng dụng **Generative AI với kiến trúc RAG (Retrieval-Augmented Generation) và LangChain**.",
    descriptionEn:
      "IBM professional project credential covering **Retrieval-Augmented Generation (RAG)**, vector indexing, and **LangChain** pipeline engineering.",
  },
  {
    id: 34,
    category: "Technology",
    name: "Fundamentals of AI Agents Using RAG and LangChain",
    issuer: "IBM – Coursera",
    year: "2026",
    dateIssued: "07/2026",
    image: AIAgentsRAGLangChainImage,
    description:
      "IBM certification on designing context-aware **AI Agents**, tool orchestration, and grounded knowledge retrieval.",
    descriptionVi:
      "Chứng chỉ chuyên môn của **IBM** về thiết kế **AI Agents**, điều phối công cụ (tool-calling) và chống ảo giác mô hình ngôn ngữ lớn bằng RAG.",
    descriptionEn:
      "IBM certification on designing context-aware **AI Agents**, tool orchestration, and grounded knowledge retrieval.",
  },
  {
    id: 5,
    category: "Technology",
    name: "Build AI Agents & Automate Workflows with n8n",
    issuer: "LinkedIn Learning / FPT Software Training",
    year: "2025",
    dateIssued: "09/2025",
    image: AIAgentsImage,
    description:
      "Completed training on building automated multi-step **AI Agents, webhook pipelines, and API integrations** with n8n.",
    descriptionVi:
      "Chứng chỉ xây dựng **AI Agents & Tự động hóa quy trình nghiệp vụ bằng n8n** (tích hợp Webhook, REST API và điều phối tác vụ tự động).",
    descriptionEn:
      "Completed training on building automated multi-step **AI Agents, webhook pipelines, and API integrations** with n8n.",
  },
  {
    id: 42,
    category: "Technology",
    name: "Initiating and Planning Projects (Agile & WBS)",
    issuer: "University of California, Irvine – Coursera",
    year: "2026",
    dateIssued: "01/2026",
    image: PMInitiatingImage,
    description:
      "UC Irvine Project Management credential covering **stakeholder analysis, project charters, scope definition, and Work Breakdown Structures (WBS)**.",
    descriptionVi:
      "Chứng chỉ Quản trị Dự án của **Đại học California, Irvine (UC Irvine)** về phân tích các bên liên quan (Stakeholders), xác định phạm vi dự án và phân rã WBS.",
    descriptionEn:
      "UC Irvine Project Management credential covering **stakeholder analysis, project charters, scope definition, and Work Breakdown Structures (WBS)**.",
  },
  {
    id: 45,
    category: "Technology",
    name: "Project Management Capstone (Scope, Schedule & Risk)",
    issuer: "University of California, Irvine – Coursera",
    year: "2026",
    dateIssued: "01/2026",
    image: PMCapstoneImage,
    description:
      "Capstone certification from **UC Irvine** applying end-to-end project planning, budgeting, risk mitigation, and change request governance.",
    descriptionVi:
      "Chứng chỉ Đồ án Tổng hợp Quản lý Dự án của **UC Irvine**: lập kế hoạch tiến độ, ước lượng ngân sách, quản trị rủi ro và kiểm soát Change Requests.",
    descriptionEn:
      "Capstone certification from **UC Irvine** applying end-to-end project planning, budgeting, risk mitigation, and change request governance.",
  },
  {
    id: 41,
    category: "Technology",
    name: "Ethics & Governance of Artificial Intelligence",
    issuer: "Politecnico di Milano & CertNexus – Coursera",
    year: "2026",
    dateIssued: "05/2026",
    image: EthicsOfAIImage,
    description:
      "Completed coursework from **Politecnico di Milano** and **CertNexus** on AI risk mitigation, data privacy governance, and responsible LLM deployment.",
    descriptionVi:
      "Chứng chỉ của **Politecnico di Milano & CertNexus** về quản trị rủi ro dữ liệu, bảo mật thông tin và kiểm định chất lượng khi triển khai hệ thống AI.",
    descriptionEn:
      "Completed coursework from **Politecnico di Milano** and **CertNexus** on AI risk mitigation, data privacy governance, and responsible LLM deployment.",
  },
  {
    id: 11,
    category: "Technology",
    name: "Data Visualization & Analytical Reporting",
    issuer: "IBM / freeCodeCamp",
    year: "2024",
    dateIssued: "04/2024",
    image: DataVisualizationImage,
    description:
      "Certification in transforming operational datasets into clear executive charts, KPI dashboards, and analytical insights.",
    descriptionVi:
      "Chứng chỉ **Trực quan hóa & Phân tích Dữ liệu**, chuyển hóa dữ liệu vận hành thô thành biểu đồ KPI và báo cáo phục vụ ra quyết định.",
    descriptionEn:
      "Certification in transforming operational datasets into clear executive charts, KPI dashboards, and analytical insights.",
  },
  {
    id: 23,
    category: "Technology",
    name: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    year: "2024",
    dateIssued: "03/2024",
    image: JSAlgorithmsImage,
    description:
      "300-hour certification covering **data structures, sorting/searching algorithms, recursion, and object-oriented/functional programming**.",
    descriptionVi:
      "Chứng chỉ 300 giờ của **freeCodeCamp** về Cấu trúc Dữ liệu, Giải thuật, lập trình hướng đối tượng và tối ưu độ phức tạp thuật toán.",
    descriptionEn:
      "300-hour certification covering **data structures, sorting/searching algorithms, recursion, and object-oriented/functional programming**.",
  },
  {
    id: 6,
    category: "Technology",
    name: "Programming with JavaScript & Front-End Engineering",
    issuer: "Meta – Coursera",
    year: "2024",
    dateIssued: "05/2024",
    image: ProgrammingJSImage,
    description:
      "Meta Professional Certificate coursework covering **ES6+ JavaScript, modular architecture, unit testing with Jest, and Semantic HTML/CSS**.",
    descriptionVi:
      "Chứng chỉ chuyên ngành từ **Meta (Coursera)** về lập trình JavaScript ES6+, kiến trúc module hóa và kiểm thử đơn vị tự động với Jest.",
    descriptionEn:
      "Meta Professional Certificate coursework covering **ES6+ JavaScript, modular architecture, unit testing with Jest, and Semantic HTML/CSS**.",
  },
  {
    id: 8,
    category: "Technology",
    name: "HTML and CSS in Depth (Responsive UI & Accessibility)",
    issuer: "Meta – Coursera",
    year: "2024",
    dateIssued: "05/2024",
    image: HTMLCSSDepthImage,
    description:
      "Meta credential covering semantic DOM structure, CSS Grid/Flexbox systems, and WCAG web accessibility standards.",
    descriptionVi:
      "Chứng chỉ từ **Meta (Coursera)** chuyên sâu về cấu trúc HTML5 ngữ nghĩa, hệ thống bố cục Grid/Flexbox và tiêu chuẩn truy cập WCAG.",
    descriptionEn:
      "Meta credential covering semantic DOM structure, CSS Grid/Flexbox systems, and WCAG web accessibility standards.",
  },
  {
    id: 3,
    category: "Event",
    name: "National Finalist — FPTU Innocode Camp SU25",
    issuer: "FPT Education",
    year: "2025",
    dateIssued: "07/2025",
    image: InnocodeCampActivityImage,
    description:
      "National Finalist certificate as **Team Leader** of a 5-developer team building a full-stack platform at **FPTU Innocode Camp SU25**.",
    descriptionVi:
      "Chứng nhận vào **Vòng Chung kết Toàn quốc FPTU Innocode Camp SU25** với vai trò **Đội trưởng (Team Leader)** dẫn dắt nhóm 5 lập trình viên.",
    descriptionEn:
      "National Finalist certificate as **Team Leader** of a 5-developer team building a full-stack platform at **FPTU Innocode Camp SU25**.",
  },
  {
    id: 4,
    category: "Event",
    name: "National Finalist — FPT Research Festival (ResFes)",
    issuer: "FPT Education",
    year: "2024",
    dateIssued: "06/2024",
    image: DreamersResfresImage,
    description:
      "National Finalist recognition across 5 FPT campuses for academic research methodology, data synthesis, and panel defense.",
    descriptionVi:
      "Chứng nhận **Đội trưởng vào Chung kết Toàn quốc Ngày hội Nghiên cứu Khoa học ResFes** quy mô liên cơ sở 5 miền của FPT Education.",
    descriptionEn:
      "National Finalist recognition across 5 FPT campuses for academic research methodology, data synthesis, and panel defense.",
  },
  {
    id: 18,
    category: "Event",
    name: "Head Referee & Organizing Committee — FPTU AI & Robotics",
    issuer: "FPT University",
    year: "2025",
    dateIssued: "08/2025",
    image: RoboticsImage,
    description:
      "Recognized as **Head Referee & Organizing Committee Member** for the **FPTU AI & Robotics Challenge 2025**.",
    descriptionVi:
      "Chứng nhận **Trưởng ban Trọng tài & Ban Tổ chức** giải đấu công nghệ **FPTU AI & Robotics Challenge 2025**.",
    descriptionEn:
      "Recognized as **Head Referee & Organizing Committee Member** for the **FPTU AI & Robotics Challenge 2025**.",
  },
  {
    id: 32,
    category: "Other",
    name: "FPT University Entrance Scholarship & Founder Honor",
    issuer: "FPT University & The Dreamers",
    year: "2023",
    dateIssued: "05/2023",
    image: HocBong2023Image,
    description:
      "Awarded a **Software Engineering Merit Scholarship** at FPT University alongside Founder leadership recognition at The Dreamers.",
    descriptionVi:
      "Chứng nhận đạt **Học bổng Tuyển sinh ngành Kỹ thuật Phần mềm** của Đại học FPT và Vinh danh Nhà sáng lập tổ chức The Dreamers.",
    descriptionEn:
      "Awarded a **Software Engineering Merit Scholarship** at FPT University alongside Founder leadership recognition at The Dreamers.",
  },
];

export const prizes = [
  {
    id: 8,
    title: "Hackathon Computer Vision 2026 (SIT Singapore)",
    position: "Winner (First Place)",
    year: "08/2026",
    organization: "Singapore Institute of Technology (SIT) × FPT Education",
    description:
      "Awarded **Winner (First Place)** at the international **Hackathon Computer Vision 2026** (`06/08/2026`) — designing high-speed data preprocessing and computer vision inference pipelines under intense competition constraints.",
    image: HackathonCVImage,
  },
  {
    id: 9,
    title: "International Scientific Paper (ICTA 2026)",
    position: "Co-Author / Researcher",
    year: "07/2026",
    organization: "ICTA 2026 International Conference",
    description:
      "Co-authored international research paper accepted at **ICTA 2026** on *ThreadLearn: AI Race-Condition Detector & Fix Suggestion Engine* (`Qwen2.5-Coder 1.5B QLoRA` + `Hybrid RAG BM25 & AST`), achieving `73.3%` accuracy vs. `GPT-3.5-turbo`'s `65.0%`.",
  },
  {
    id: 1,
    title: "FPTU Innocode Camp SU25",
    position: "National Finalist (Team Leader)",
    year: "07/2025",
    organization: "FPT Education",
    description:
      "Led a 5-developer team to the **National Final Round (08/07/2025)** of Innocode Camp SU25, owning system design, Java Spring Boot backend architecture, and sprint execution.",
  },
  {
    id: 2,
    title: "FPT Research Festival (ResFes 2024)",
    position: "National Finalist (Team Leader)",
    year: "06/2024",
    organization: "FPT Education (5-Campus National Final)",
    description:
      "Led the Dreamer ResFres research team to the **5-campus National Final Round (20/06/2024)**, defending original research methodology and data findings before academic juries.",
  },
  {
    id: 7,
    title: "FPT Code Talent & Code Mosaic Contests",
    position: "Finalist",
    year: "10/2025",
    organization: "FPT Education",
    description:
      "Advanced to the **Final Rounds** of both **FPT Code Talent** and **Code Mosaic** algorithmic competitions covering data structures, OOP system design, and time-complexity optimization.",
  },
  {
    id: 3,
    title: "Phan Chau Trinh Talent Contest — Best Interview",
    position: "Winner (First Place) & 1st Runner-Up Overall",
    year: "04/2022",
    organization: "Phan Chau Trinh High School",
    description:
      "Won **First Place in the Final Live Q&A Interview Round** and **First Runner-up Overall** at Phan Chau Trinh High School's annual Talent Contest.",
  },
];

// ============================================================================
// CURATED LEADERSHIP, TECH COMMUNITY & PUBLIC SPEAKING ACTIVITIES (8 ITEMS)
// ============================================================================
export const activities = [
  {
    id: 1,
    title: "Founder & Team Lead — The Dreamers Charity Organization",
    titleVi: "Nhà Sáng Lập & Trưởng Nhóm — Tổ Chức Thiện Nguyện The Dreamers",
    titleEn: "Founder & Team Lead — The Dreamers Charity Organization",
    role: "Founder & President (30+ Volunteers)",
    roleVi: "Nhà sáng lập & Trưởng nhóm (30+ Tình nguyện viên)",
    roleEn: "Founder & President (30+ Volunteers)",
    duration: "06/2024 – Hiện tại",
    organization: "The Dreamers Organization",
    image: DuAnDreamHighImage,
    description:
      "Founded, recruited, and manage **30+ student volunteers** delivering free coding (`Scratch`), math, English, and communication classes to orphaned children in Da Nang (including Hoa Mai Orphanage, Dream High, and Tet Hy Vong).",
    descriptionVi:
      "Sáng lập, tuyển dụng và trực tiếp điều hành **hơn 30 tình nguyện viên sinh viên** tổ chức các lớp dạy miễn phí Tin học (`Scratch`), Toán, Tiếng Anh và kỹ năng giao tiếp cho trẻ em mồ côi tại Mái ấm Hoa Mai, Đà Nẵng (chuỗi dự án *Dream High*, *Tết Hy Vọng*).",
    descriptionEn:
      "Founded, recruited, and manage **30+ student volunteers** delivering free coding (`Scratch`), math, English, and communication classes to orphaned children in Da Nang (including Hoa Mai Orphanage, Dream High, and Tet Hy Vong).",
    status: "Active",
  },
  {
    id: 2,
    title: "Professional Event MC (50+ Tech & University Events)",
    titleVi: "MC Sự Kiện Chuyên Nghiệp (50+ Hội Thảo Công Nghệ & Sự Kiện Đại Học)",
    titleEn: "Professional Event MC (50+ Tech & University Events)",
    role: "Master of Ceremonies & Core Member",
    roleVi: "Người dẫn chương trình & Thành viên nòng cốt",
    roleEn: "Master of Ceremonies & Core Member",
    duration: "01/2024 – Hiện tại",
    organization: "FPT University · Mic Home & FUM Club",
    image: MicHomeFUMClubImage,
    description:
      "Hosted **50+ conferences, tech workshops, and university galas** with live audiences of **600 to 1,000+ attendees**, building strong executive communication, live Q&A moderation, and stakeholder facilitation skills.",
    descriptionVi:
      "Trực tiếp cầm mic dẫn dắt **hơn 50 hội thảo công nghệ, lễ kỷ niệm và sự kiện toàn trường** với quy mô từ **600 đến hơn 1.000+ người tham dự**; rèn luyện khả năng truyền đạt mạch lạc, điều phối thảo luận và phỏng vấn khách hàng.",
    descriptionEn:
      "Hosted **50+ conferences, tech workshops, and university galas** with live audiences of **600 to 1,000+ attendees**, building strong executive communication, live Q&A moderation, and stakeholder facilitation skills.",
    status: "Active",
  },
  {
    id: 3,
    title: "Head Referee — FPTU AI & Robotics Competition 2025",
    titleVi: "Trưởng Ban Trọng Tài — Giải Đấu FPTU AI & Robotics 2025",
    titleEn: "Head Referee — FPTU AI & Robotics Competition 2025",
    role: "Head Referee (Trưởng ban Trọng tài)",
    roleVi: "Trưởng ban Trọng tài",
    roleEn: "Head Referee",
    duration: "07/2025 – 08/2025",
    organization: "FPT University",
    image: AIRoboticsImage,
    description:
      "Appointed by faculty as **Head Referee** overseeing technical rule compliance, scoring verification, and match arbitration across competing AI & Robotics engineering teams.",
    descriptionVi:
      "Được nhà trường tín nhiệm giao vai trò **Trưởng ban Trọng tài**, trực tiếp giám sát quy chuẩn kỹ thuật, thẩm định kết quả thi đấu và phân xử chuyên môn giữa các đội thi AI & Robotics.",
    descriptionEn:
      "Appointed by faculty as **Head Referee** overseeing technical rule compliance, scoring verification, and match arbitration across competing AI & Robotics engineering teams.",
    status: "Completed",
  },
  {
    id: 4,
    title: "Team Leader — FPTU Innocode Camp SU25 National Finals",
    titleVi: "Đội Trưởng Chung Kết Toàn Quốc — FPTU Innocode Camp SU25",
    titleEn: "Team Leader — FPTU Innocode Camp SU25 National Finals",
    role: "Team Leader (5-Developer Team)",
    roleVi: "Đội trưởng (Nhóm 5 lập trình viên)",
    roleEn: "Team Leader (5-Developer Team)",
    duration: "06/2025 – 08/2025",
    organization: "FPT Education",
    image: InnocodeCampActivityImage,
    description:
      "Directed a 5-member engineering team through requirements scoping, Spring Boot + React implementation, and live product defense at the National Final Round.",
    descriptionVi:
      "Dẫn dắt nhóm 5 lập trình viên từ khâu phân tích bài toán, thiết kế kiến trúc Spring Boot + React đến bảo vệ sản phẩm trực tiếp tại Vòng Chung kết Toàn quốc.",
    descriptionEn:
      "Directed a 5-member engineering team through requirements scoping, Spring Boot + React implementation, and live product defense at the National Final Round.",
    status: "Completed",
  },
  {
    id: 5,
    title: "Team Leader — FPT Research Festival (ResFes) Finals",
    titleVi: "Đội Trưởng Nghiên Cứu Khoa Học — Chung Kết FPT ResFes",
    titleEn: "Team Leader — FPT Research Festival (ResFes) Finals",
    role: "Research Team Leader",
    roleVi: "Trưởng nhóm nghiên cứu",
    roleEn: "Research Team Leader",
    duration: "03/2024 – 06/2024",
    organization: "FPT Education",
    image: ResFresActivityImage,
    description:
      "Led multi-stage academic research, quantitative data synthesis, and jury defense across 5 FPT University campuses nationwide.",
    descriptionVi:
      "Điều phối nhóm nghiên cứu học thuật, tổng hợp số liệu khảo sát và thuyết trình phản biện trước hội đồng giám khảo liên cơ sở 5 miền của Đại học FPT.",
    descriptionEn:
      "Led multi-stage academic research, quantitative data synthesis, and jury defense across 5 FPT University campuses nationwide.",
    status: "Completed",
  },
  {
    id: 6,
    title: "Guest Speaker — Phan Chau Trinh High School Career Talk",
    titleVi: "Diễn Giả Hướng Nghiệp CNTT — THPT Phan Châu Trinh",
    titleEn: "Guest Speaker — Phan Chau Trinh High School Career Talk",
    role: "Alumni Guest Speaker & Mentor",
    roleVi: "Diễn giả khách mời & Cố vấn cựu học sinh",
    roleEn: "Alumni Guest Speaker & Mentor",
    duration: "01/2025",
    organization: "Phan Chau Trinh High School",
    image: AlumniGuidanceImage,
    description:
      "Invited back to Phan Chau Trinh High School to mentor 12th-grade students on Software Engineering, Business Analysis career paths, and university preparation.",
    descriptionVi:
      "Được mời trở lại trường THPT Phan Châu Trinh chia sẻ định hướng ngành Kỹ thuật Phần mềm, lộ trình nghề Business Analyst / Kỹ sư CNTT và giải đáp trực tiếp cho học sinh khối 12.",
    descriptionEn:
      "Invited back to Phan Chau Trinh High School to mentor 12th-grade students on Software Engineering, Business Analysis career paths, and university preparation.",
    status: "Completed",
  },
  {
    id: 7,
    title: "External Relations & Main Coordinator — Hon Thien Dat Viet Gala",
    titleVi: "Điều Phối Chính & Đối Ngoại — Gala Hồn Thiêng Đất Việt",
    titleEn: "External Relations & Main Coordinator — Hon Thien Dat Viet Gala",
    role: "Main Coordinator & Sponsorship Lead",
    roleVi: "Điều phối chính & Phụ trách Đối ngoại",
    roleEn: "Main Coordinator & Sponsorship Lead",
    duration: "06/2024 – 07/2024",
    organization: "FPT University",
    image: GalaHonTanDatVietImage,
    description:
      "Coordinated external partners, sponsorship negotiations, multi-department logistics, and live stage operations for a flagship university cultural gala.",
    descriptionVi:
      "Phụ trách đàm phán đối tác tài trợ, điều phối hậu cần liên bộ phận và vận hành trực tiếp đêm Gala quy mô lớn tại Đại học FPT.",
    descriptionEn:
      "Coordinated external partners, sponsorship negotiations, multi-department logistics, and live stage operations for a flagship university cultural gala.",
    status: "Completed",
  },
  {
    id: 8,
    title: "Student Ambassador — Da Nang 'Working Space' Initiative & Fundraising",
    titleVi: "Đại Sứ Sinh Viên Dự Án Kinh Tế Đà Nẵng & Chiến Dịch Gây Quỹ",
    titleEn: "Student Ambassador — Da Nang 'Working Space' Initiative & Fundraising",
    role: "Student Ambassador & Campaign Treasurer",
    roleVi: "Đại sứ Sinh viên & Quản lý Ngân sách Chiến dịch",
    roleEn: "Student Ambassador & Campaign Treasurer",
    duration: "10/2024 – 12/2025",
    organization: "Da Nang Youth Economic Project & The Dreamers",
    image: CharityFundraisingImage,
    description:
      "Represented university students in Da Nang's 'Working Space' economic project and managed transparent budgeting for community charity drives.",
    descriptionVi:
      "Đại sứ sinh viên tại dự án kinh tế 'Working Space' Đà Nẵng, đồng thời trực tiếp lập kế hoạch tài chính và quản lý ngân sách minh bạch cho các chiến dịch gây quỹ cộng đồng.",
    descriptionEn:
      "Represented university students in Da Nang's 'Working Space' economic project and managed transparent budgeting for community charity drives.",
    status: "Completed",
  },
];

export const socialLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/trungle2605/",
    icon: "FaLinkedin",
  },
  {
    name: "GitHub",
    url: "https://github.com/trung2605",
    icon: "FaGithub",
  },
  {
    name: "Email",
    url: "mailto:letritrung2605@gmail.com",
    icon: "FaEnvelope",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/trung.le.2605",
    icon: "FaFacebook",
  },
];

// Clean, BA-first & technical-literate pills (preserving Java/Spring for E2E checks)
export const allSkillsData = [
  { name: "BRD / SRS (Karl Wiegers)", color: "from-amber-400 to-amber-600", level: 94 },
  { name: "BPMN 2.0 & UML (139+)", color: "from-yellow-500 to-amber-600", level: 92 },
  { name: "User Stories & AC", color: "from-emerald-500 to-teal-600", level: 92 },
  { name: "Figma Wireframing", color: "from-pink-500 to-rose-600", level: 90 },
  { name: "SQL (CTE & Window Fn)", color: "from-blue-600 to-sky-700", level: 90 },
  { name: "PostgreSQL (61 Tables)", color: "from-sky-500 to-blue-600", level: 90 },
  { name: "UAT & Test Design (2.5K+)", color: "from-emerald-500 to-green-700", level: 92 },
  { name: "Jira & Confluence", color: "from-blue-500 to-blue-700", level: 92 },
  { name: "Postman REST API & Webhook", color: "from-orange-500 to-amber-600", level: 92 },
  { name: "Java 21 & Spring Boot", color: "from-green-500 to-green-700", level: 88 },
  // Secondary expandable stack
  { name: "Gap Analysis (As-Is / To-Be)", color: "from-indigo-500 to-blue-600", level: 92 },
  { name: "4-State FSM & ERD", color: "from-amber-500 to-orange-600", level: 92 },
  { name: "Draw.io & Visual Paradigm", color: "from-purple-500 to-indigo-600", level: 90 },
  { name: "Excel (Pivot / XLOOKUP)", color: "from-green-600 to-emerald-700", level: 88 },
  { name: "Looker Studio Analytics", color: "from-blue-500 to-cyan-600", level: 86 },
  { name: "Agile / Scrum & Kanban", color: "from-teal-500 to-emerald-600", level: 92 },
  { name: "VietQR & PayOS Flows", color: "from-amber-500 to-orange-600", level: 92 },
  { name: "Playwright E2E (320+)", color: "from-emerald-600 to-teal-700", level: 88 },
  { name: ".NET 8 Clean Architecture", color: "from-indigo-600 to-purple-700", level: 88 },
  { name: "React 19 & TypeScript", color: "from-cyan-400 to-blue-600", level: 88 },
  { name: "RabbitMQ DLQ & Redis", color: "from-orange-500 to-red-600", level: 85 },
  { name: "MongoDB & ChromaDB RAG", color: "from-violet-600 to-indigo-700", level: 85 },
  { name: "OutSystems Reactive", color: "from-red-600 to-pink-700", level: 82 },
  { name: "IELTS Academic 6.0", color: "from-slate-600 to-slate-800", level: 85 },
];

export const siteNavigation = [
  {
    title: "About",
    desc: "Business Analyst profile, academic background & career story",
    icon: <FaUser />,
    path: "/about",
  },
  {
    title: "Projects",
    desc: "10 BA case studies, SRS specifications & live systems",
    icon: <FaLaptopCode />,
    path: "/projects",
  },
  {
    title: "Achievements",
    desc: "FPT University GPA 3.4/4.0, IELTS 6.0 & SIT Singapore #1",
    icon: <FaGraduationCap />,
    path: "/achievements",
  },
  {
    title: "Services",
    desc: "Business Analysis, SRS consulting & turnkey SaaS delivery",
    icon: <FaRocket />,
    path: "/dich-vu",
  },
  {
    title: "Blog",
    desc: "Karl Wiegers SRS, BPMN/FSM modeling & system case studies",
    icon: <FaNewspaper />,
    path: "/blog",
  },
  {
    title: "Contact",
    desc: "Connect for Business Analyst roles or collaboration",
    icon: <FaEnvelope />,
    path: "/contact",
  },
];

export const experience = [
  {
    id: 1,
    company: "SynapForge Solutions",
    role: "IT Business Analyst & Product Team Lead",
    type: "Business Analysis & Product",
    duration: "04/2026 – Hiện tại",
    status: "Current",
    description:
      "Trực tiếp khảo sát yêu cầu khách hàng doanh nghiệp, phân tích As-Is / To-Be, biên soạn BRD/SRS (370+ Atomic FRs theo chuẩn Karl Wiegers), mô hình hóa BPMN 2.0 / UML / 4-state FSM và thiết kế wireframe Figma. Điều phối backlog Agile/Scrum cho nhóm 6 thành viên trên Jira và chủ trì nghiệm thu 2.500+ ca UAT cho `Biensovip.com` & `BrandHub`.",
    skills: [
      "BRD / SRS (370+ Atomic FRs)",
      "BPMN 2.0, UML & 4-State FSM",
      "Figma Wireframing & Prototyping",
      "SQL (PostgreSQL 61 Tables)",
      "UAT Sign-off (2,500+ TCs)",
      "Jira & Agile / Scrum",
    ],
    color: "#F5C242",
  },
  {
    id: 2,
    company: "FPT Software (FSoft Đà Nẵng)",
    role: "Software Engineering Intern (Requirements Analysis & Data QA)",
    type: "Enterprise Internship",
    duration: "08/2025 – 12/2025",
    status: "Completed",
    description:
      "Tham gia dự án doanh nghiệp theo quy trình Agile/Scrum chuẩn FPT Software: phối hợp làm rõ yêu cầu nghiệp vụ đầu mỗi Sprint, viết câu lệnh SQL (`JOIN`, `GROUP BY`) đối soát dữ liệu backend, kiểm thử luồng tích hợp RESTful API qua Postman và phát triển module trên OutSystems / Spring Boot.",
    skills: [
      "Sprint Requirement Clarification",
      "SQL Data Verification",
      "Postman REST API Testing",
      "Agile / Scrum Ceremonies",
      "OutSystems & Spring Boot",
    ],
    color: "#A7E8BD",
  },
  {
    id: 3,
    company: "The Dreamers Organization & FPT Events",
    role: "Project Lead (30+ Volunteers) & Event MC (50+ Events)",
    type: "Stakeholder Facilitation & Leadership",
    duration: "01/2024 – Hiện tại",
    status: "Current",
    description:
      "Điều hành hơn 30 tình nguyện viên tổ chức các lớp Tin học, Toán, Tiếng Anh miễn phí cho trẻ em khó khăn; dẫn dắt hơn 50 hội thảo công nghệ/sự kiện đại học (600–1.000+ khán giả) và làm Trưởng ban Trọng tài giải FPTU AI & Robotics 2025 — rèn luyện kỹ năng thuyết trình, điều phối cuộc họp và phỏng vấn stakeholder.",
    skills: [
      "Stakeholder Interviews & Facilitation",
      "Public Speaking (1,000+ Audience)",
      "Team Coordination (30+ Volunteers)",
      "Transparent Budget & Ops Governance",
    ],
    color: "#DBEAFE",
  },
];

export const languages = [
  {
    name: "Vietnamese",
    level: "Native",
    proficiency: 100,
    description: "Tiếng mẹ đẻ — phỏng vấn stakeholder, đào tạo người dùng và biên soạn BRD/SRS mạch lạc",
    flag: "🇻🇳",
  },
  {
    name: "English",
    level: "IELTS Academic 6.0 (IDP 04/2026)",
    proficiency: 82,
    description: "Du học chuyển tiếp TAR UMT Malaysia, Quán quân Hackathon tại SIT Singapore, viết SRS/Test Cases tiếng Anh",
    flag: "🇬🇧",
  },
  {
    name: "Japanese",
    level: "Elementary (A1)",
    proficiency: 25,
    description: "Hoàn thành khóa nền tảng của Japan Foundation, giao tiếp cơ bản",
    flag: "🇯🇵",
  },
];

export const funFacts = [
  {
    icon: <FaTrophy />,
    title: "SIT Singapore Hackathon Winner",
    description: "Won 1st Place at Hackathon Computer Vision 2026 hosted by SIT Singapore & FPT Education.",
  },
  {
    icon: <FaMicrophone />,
    title: "MC for 50+ Events (1,000+ Crowd)",
    description: "Hosted over 50 tech talks and university galas with live audiences up to 1,000+ attendees.",
  },
  {
    icon: <FaLightbulb />,
    title: "Founded The Dreamers (30+ Members)",
    description: "Built a 30+ volunteer team teaching free coding and English classes to orphaned children.",
  },
  {
    icon: <FaSun />,
    title: "5:30 AM Runner & Team Football",
    description: "Morning distance runs and team football keep my focus sharp during tight MVP sprints.",
  },
];

const TOTAL_PROJECTS = projects.length;
const TOTAL_CERTIFICATES = certificates.length;
const TOTAL_AWARDS = prizes.length;
const YEARS_EXPERIENCE = 4;

export const stats = [
  {
    label: "Curated Systems",
    value: `${TOTAL_PROJECTS}`,
    icon: FaCode,
    color: "text-green-600",
  },
  {
    label: "Verified Credentials",
    value: `${TOTAL_CERTIFICATES}+`,
    icon: FaCertificate,
    color: "text-purple-600",
  },
  {
    label: "Awards & Publications",
    value: `${TOTAL_AWARDS}`,
    icon: FaTrophy,
    color: "text-red-600",
  },
  {
    label: "Years in Tech",
    value: `${YEARS_EXPERIENCE}+`,
    icon: FaGraduationCap,
    color: "text-blue-600",
  },
];

export const posts = allPosts;

export const testimonials = [];

export const recruiterRoles = [
  {
    id: "fullstack",
    categories: ["ecommerce", "fullstack"],
    skillIds: ["leadership", "bpmn-uml", "figma-ux", "postgresql", "qa-testing"],
    experienceId: 1,
  },
  {
    id: "backend",
    categories: ["ecommerce", "fullstack", "ai"],
    skillIds: ["leadership", "postgresql", "google-maps", "dotnet", "spring-boot"],
    experienceId: 1,
  },
  {
    id: "frontend",
    categories: ["fullstack", "ecommerce"],
    skillIds: ["figma-ux", "leadership", "qa-testing", "react"],
    experienceId: 1,
  },
  {
    id: "lowcode",
    categories: ["fullstack", "ecommerce"],
    skillIds: ["qa-testing", "postgresql", "leadership"],
    experienceId: 2,
  },
  {
    id: "ai-ml",
    categories: ["ai", "fullstack"],
    skillIds: ["python", "postgresql", "leadership"],
    experienceId: 1,
  },
  {
    id: "freelance",
    categories: ["ecommerce", "fullstack", "ai"],
    skillIds: ["leadership", "figma-ux", "google-maps", "qa-testing"],
    experienceId: 1,
  },
];

export const skillTaxonomy = [
  {
    id: "leadership",
    label: "BRD / SRS (370+ Atomic FRs) & User Stories",
    category: "Business Analysis",
    proficiency: 94,
    projectIds: [26, 14, 11, 1, 31, 3],
  },
  {
    id: "bpmn-uml",
    label: "BPMN 2.0, UML (139+) & 4-State FSM",
    category: "Process Modeling",
    proficiency: 92,
    projectIds: [26, 14, 11, 1, 31],
  },
  {
    id: "figma-ux",
    label: "Figma Wireframing & UI/UX Prototyping",
    category: "Product & UX",
    proficiency: 90,
    projectIds: [14, 26, 11, 18, 13],
  },
  {
    id: "qa-testing",
    label: "UAT (2,500+ TCs), Postman API & Playwright E2E",
    category: "UAT & QA",
    proficiency: 92,
    projectIds: [14, 26, 24, 30, 1],
  },
  {
    id: "postgresql",
    label: "SQL (CTE, Window Fn) & ERD (61 Tables)",
    category: "Data & SQL",
    proficiency: 90,
    projectIds: [26, 14, 1, 13],
  },
  {
    id: "google-maps",
    label: "Fintech Payment Flows (VietQR / PayOS)",
    category: "Domain",
    proficiency: 92,
    projectIds: [26, 1, 31],
  },
  {
    id: "spring-boot",
    label: "Java 21 & Spring Boot Architecture",
    category: "Tech Literacy",
    proficiency: 88,
    projectIds: [14, 11, 1, 18, 24, 3],
  },
  {
    id: "dotnet",
    label: ".NET 8 Clean Architecture",
    category: "Tech Literacy",
    proficiency: 88,
    projectIds: [26],
  },
  {
    id: "react",
    label: "React 19 & Mobile (79 Screens) Scope",
    category: "Tech Literacy",
    proficiency: 88,
    projectIds: [26, 14, 11, 1, 18, 31, 13],
  },
  {
    id: "python",
    label: "AI / RAG Workflow & Data Analytics",
    category: "AI & Data",
    proficiency: 86,
    projectIds: [24, 14, 11, 1],
  },
];
