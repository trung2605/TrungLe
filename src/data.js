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

const McHubShot1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579575/my-website/assets/projects/screenshots/01-landing.png";
const McHubShot2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579578/my-website/assets/projects/screenshots/01-dashboard-full.png";
const McHubShot3 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579580/my-website/assets/projects/screenshots/04-voice-library.png";

const BrandHubShot1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579601/my-website/assets/projects/screenshots/DA-D19-01.png";
const BrandHubShot2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579603/my-website/assets/projects/screenshots/DA-D19-02.png";

const ThreadLearnShot1 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579605/my-website/assets/projects/screenshots/slide_07_pipeline.png";
const ThreadLearnShot2 =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1789579607/my-website/assets/projects/screenshots/slide_11_main_results.png";

// Verified Certificate Assets
const AIAgentsImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962650/my-website/assets/Certificate/TechnologyCertificates/CertificateOfCompletion_Build_AI_Agents_and_Automate_Workflows_with_n8n-1.png";
const DataVisualizationImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962653/my-website/assets/Certificate/TechnologyCertificates/Data_Visualization.png";
const IELTSRealImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783838534/my-website/assets/Certificate/Language/IELTS_Real.png";
const FsoftOJTImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1783838532/my-website/assets/Certificate/Language/FPT_OJT.png";
const HackathonCVImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1787394791/my-website/assets/Certificate/AI_Computer_Vision.png";
const CertOfMeritImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1787394844/my-website/assets/Certificate/giaykhen387.png";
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
const DuAnDreamHighImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962681/my-website/assets/activities/Du_An_Dream_High.jpg";
const AIRoboticsImage =
  "https://res.cloudinary.com/dvwt6npcl/image/upload/f_auto,q_auto/v1769962685/my-website/assets/activities/AI_Robotics_Referee.jpg";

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
    "Business Analyst (IT BA) & Trưởng nhóm Phát triển Sản phẩm tại SynapForge Solutions. Đã tốt nghiệp Cử nhân CNTT - Kỹ thuật Phần mềm ĐH FPT (12/2026, GPA 3.4/4.0), sẵn sàng làm việc full-time ngay tại TP.HCM. Cựu Thực tập sinh FPT Software, IELTS 6.0, Quán quân Hackathon CV 2026 (SIT Singapore), trực tiếp chuẩn hóa 374 Atomic FRs, 460+ sơ đồ Visual Paradigm cùng 8.872 ca kiểm thử UAT.",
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
      "Mình là **Lê Trí Trung** (sinh năm 2005), **IT Business Analyst kiêm Trưởng nhóm Phát triển Sản phẩm** tại **SynapForge Solutions** (`synapforge.id.vn`). Thế mạnh cốt lõi của mình là đứng ở giao điểm giữa Nghiệp vụ và Kỹ thuật: trực tiếp phỏng vấn khách hàng (Stakeholder Elicitation), phân tích khoảng trống hiện trạng – mục tiêu (`As-Is / To-Be`), biên soạn đặc tả **BRD / SRS / User Stories** chuẩn Karl Wiegers (3rd Ed.), mô hình hóa quy trình **BPMN 2.0 / UML / FSM**, truy vấn dữ liệu **SQL** và chủ trì kiểm thử nghiệm thu **UAT**.\n\nMình tốt nghiệp Cử nhân Kỹ thuật Phần mềm tại **[Trường Đại học FPT](/achievements?tab=education)** (**Tốt nghiệp: 12/2026 · GPA 3.4/4.0**), hoàn thành kỳ thực tập doanh nghiệp tại **FPT Software**, tham gia **Du học chuyển tiếp Quốc tế** tại **ĐH TAR UMT Kuala Lumpur, Malaysia** (12/2023), sở hữu chứng chỉ **IELTS Academic 6.0** (IDP Education, 04/2026 — viết SRS/BRD/Test Cases song ngữ) và là cựu học sinh **THPT Phan Châu Trinh** (**GPA 9.2/10.0**).\n\nNền tảng Kỹ thuật Phần mềm giúp mình làm việc sát cánh cùng đội ngũ Dev và QC mà không bị độ trễ giao tiếp: hiểu sâu thiết kế CSDL quan hệ (97 bảng PostgreSQL / 61 bảng Marketplace), API/Webhook (`RESTful`, `VietQR`, `PayOS`), hàng đợi bất đồng bộ và kiểm thử tự động. Mình cũng đạt **[Quán quân (1st Place) Hackathon Computer Vision 2026](/achievements?tab=prizes)** tại **SIT Singapore**, là **[Đồng tác giả bài báo quốc tế ICTA 2026](/achievements?tab=prizes)** và là Đội trưởng vào **Chung kết Toàn quốc InnoCodeCamp 2025 & ResFes 2024**.\n\nBốn bộ hồ sơ dự án chủ lực (cùng công trình nghiên cứu ICTA 2026) minh chứng rõ nhất năng lực phân tích nghiệp vụ của mình:\n1. **[Biensovip.com](/projects/26) (IT Business Analyst & Product Owner):** Khảo sát quy trình sổ sách thủ công với chủ doanh nghiệp để chuẩn hóa **61 Atomic FRs, 57 Use Cases & 51 Business Rules**, dựng **86 sơ đồ Visual Paradigm UML/ERD**, mô hình **61 bảng PostgreSQL**, máy trạng thái **4-state FSM**, đối soát **VietQR Webhook (`<0.5s`)** và nghiệm thu **2.980 ca kiểm thử (100% Pass)**, đưa MVP chạy thật đúng hạn 30 ngày.\n2. **[BrandHub](/projects/14) (Lead Business Analyst & QA/UAT Lead):** Phân tích 6 điểm nghẽn vận hành agency thành **141 Atomic FRs SRS** (Karl Wiegers Zero-Manage Rule), **141 Use Cases (`UC-001–UC-141`), 65 Business Rules**, vẽ **BPMN 2.0 duyệt 3 bước**, **150+ sơ đồ Visual Paradigm**, Dual-DB **97 bảng PostgreSQL 17 + 52 collection MongoDB**, Figma **79 màn hình Mobile** và chủ trì **2.512 ca UAT (100% Pass vòng 3) + 320+ kịch bản E2E** tại `brandhub.id.vn`.\n3. **[The MC Hub](/projects/11) (Lead Business Analyst & Product Lead):** Khảo sát chuyên gia MC, biên soạn **116 Atomic FRs SRS**, **65 Business Rules** kèm **143 sơ đồ Visual Paradigm UML 2.5**, **51 collection MongoDB**, thu hút **87 MC, 2.400+ lượt luyện tập** và nghiệm thu **2.088 ca kiểm thử**.\n4. **[Job Finder](/projects/1) & [ThreadLearn AI](/projects/24):** Chuẩn hóa **56 Atomic FRs, 81 sơ đồ Visual Paradigm, ERD 42 bảng PostgreSQL 16** & **1.292 ca kiểm thử** (`P@5 = 89,6%`) cùng công trình nghiên cứu quốc tế **ICTA 2026** (kho **2.050 tài liệu**, benchmark **300 ca** đạt `73,3%`).\n\nNgoài công việc chuyên môn, kinh nghiệm làm **MC cho hơn 50 sự kiện lớn (600–1.000+ khán giả)**, Trưởng ban Trọng tài giải **FPTU AI & Robotics 2025** và điều hành **30+ tình nguyện viên tại [The Dreamers](/activities)** giúp mình rèn khả năng lắng nghe, đặt câu hỏi khai thác yêu cầu, thuyết trình giải pháp và điều phối các bên liên quan mạch lạc.",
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
      "Phỏng vấn stakeholder, phân tích As-Is / To-Be, biên soạn 374 Atomic FRs (Karl Wiegers SRS), User Stories & Acceptance Criteria, mô hình hóa BPMN 2.0, 460+ sơ đồ Visual Paradigm UML và máy trạng thái 4-state FSM.",
    icon: <FaRocket className="w-8 h-8" style={{ color: "#18181B" }} />,
  },
  {
    title: "Truy Vấn SQL, Thiết Kế Dữ Liệu & API Specs",
    description:
      "Nền tảng Kỹ thuật Phần mềm vững chắc: thiết kế ERD & Data Dictionary (97 bảng PostgreSQL BrandHub, 61 bảng Biensovip, 42 bảng Job Finder), viết SQL nâng cao (JOIN, CTE, Window Fn) và đặc tả RESTful API / VietQR Webhook.",
    icon: <FaGlobe className="w-8 h-8" style={{ color: "#18181B" }} />,
  },
  {
    title: "Kiểm Thử Nghiệp Vụ UAT & Truy Vết Yêu Cầu",
    description:
      "Xây dựng ma trận truy vết RTM hai chiều 1-to-1 (WBS <-> SRS <-> SDD <-> Test), thiết kế và nghiệm thu 8.872 ca kiểm thử (2.980 Biensovip, 2.512 BrandHub, 2.088 The MC Hub, 1.292 Job Finder) và đào tạo vận hành.",
    icon: <FaTrophy className="w-8 h-8" style={{ color: "#18181B" }} />,
  },
  {
    title: "Giao Tiếp Stakeholder & Điều Phối Agile/Scrum",
    description:
      "Điều phối nhóm 5–6 thành viên trên 16 Sprint Jira (525 man-days), IELTS 6.0 viết tài liệu song ngữ, dẫn dắt hơn 50 sự kiện quy mô 1.000+ khán giả và Quán quân Hackathon tại SIT Singapore 2026.",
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
    gpa: "374 Atomic FRs",
    status: "Current",
    techStack: ["BRD / SRS (Karl Wiegers)", "BPMN 2.0 / 460+ VP UML", "Figma Wireframing", "SQL (PostgreSQL)", "Jira (16 Sprints)", "UAT (8,872 TCs)"],
    diffStat: "374 Atomic FRs · 460+ VP Diagrams · 8,872 Verified TCs",
    highlights: [
      "Trực tiếp khảo sát yêu cầu khách hàng doanh nghiệp, phân tích As-Is / To-Be, biên soạn BRD/SRS (374 Atomic FRs) và thiết kế wireframe Figma",
      "Mô hình hóa luồng nghiệp vụ bằng BPMN 2.0, 460+ sơ đồ Visual Paradigm (Use Case, Class, Sequence, ERD) và máy trạng thái 4-state FSM; quản lý backlog Jira 16 Sprints (525 man-days)",
      "Chủ trì kiểm thử nghiệm thu UAT (2.980 Biensovip, 2.512 BrandHub, 2.088 The MC Hub), đối soát dữ liệu SQL và đào tạo bàn giao vận hành"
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
    degree: "Đã tốt nghiệp Cử nhân CNTT — Kỹ thuật Phần mềm (12/2026)",
    degreeVi: "Đã tốt nghiệp Cử nhân CNTT — Kỹ thuật Phần mềm (12/2026)",
    degreeEn: "B.S. in Information Technology — Software Engineering (Graduated 12/2026)",
    duration: "09/2023 - 12/2026",
    gpa: "GPA 3.4/4.0",
    status: "Graduated",
    techStack: ["Software Requirements (BA)", "System Analysis & Design", "Java 21 / .NET 8", "Database Systems & SQL", "Software Testing & QA"],
    diffStat: "Đã tốt nghiệp 12/2026 · GPA 3.4/4.0 · Quán quân SIT 2026",
    highlights: [
      "Đã tốt nghiệp Cử nhân Kỹ thuật Phần mềm (12/2026) với GPA 3.4/4.0 và danh hiệu Sinh viên Giỏi học kỳ; sẵn sàng nhận việc IT BA full-time ngay tại TP.HCM",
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
      { name: "BRD / SRS (374 Atomic FRs) & User Stories / AC", level: 94 },
      { name: "Process Modeling (BPMN 2.0, 460+ VP UML, FSM)", level: 92 },
      { name: "Figma Wireframing & Interactive Prototyping", level: 90 },
    ],
  },
  {
    category: "SQL, Data Modeling & API Analysis",
    items: [
      { name: "SQL (JOIN, GROUP BY, CTE, Window Fn · PostgreSQL)", level: 90 },
      { name: "Relational ERD & Data Dictionary (97+ PG Tables)", level: 90 },
      { name: "RESTful API & Webhook Specs (Postman, VietQR, PayOS)", level: 92 },
      { name: "Excel / Sheets (Pivot, XLOOKUP) & Looker Studio", level: 88 },
    ],
  },
  {
    category: "UAT, Quality Assurance & Agile Delivery",
    items: [
      { name: "UAT Planning & Test Case Design (8,872 Verified TCs)", level: 92 },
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
// STRICTLY CURATED BA FLAGSHIP PORTFOLIO (5 CASE STUDIES)
// Synced directly with Karl Wiegers Report 1-7 & Visual Paradigm Suites.
// ============================================================================
export const projects = [
  {
    id: 26,
    title: "Biensovip.com: Sàn Giao Dịch, Đấu Giá & Định Giá Biển Số Quốc Gia",
    role: "IT Business Analyst & Product Owner",
    roleVi: "IT Business Analyst & Product Owner",
    roleEn: "IT Business Analyst & Product Owner",
    duration: "06/2026 – Hiện tại",
    image: BiensovipShot1,
    description:
      "End-to-end B2B/B2C digital transformation case study shipped as a live MVP in **30 days**: conducted stakeholder As-Is/To-Be discovery, standardized **61 Atomic FRs across 10 modules**, **57 Use Cases**, and **51 Business Rules**, modeled **86 Visual Paradigm (`.vpp`) UML/ERD diagrams**, designed **61 PostgreSQL tables (`<8ms` GIN Index across 1.1M+ VPA auction records)**, a **4-state Order FSM**, **`<0.5s` VietQR Webhook + 15m Redis Lock**, and verified **2,980 Test Cases (1,490 Unit + 1,490 System/UAT — 100% Passed)**.",
    descriptionVi:
      "Case study chuyển đổi số B2B/B2C bàn giao MVP chạy thật sau **30 ngày**: trực tiếp khảo sát As-Is / To-Be với chủ doanh nghiệp, chuẩn hóa bộ Report 1–7 gồm **61 Atomic FRs trên 10 phân hệ**, **57 Use Cases**, **51 Business Rules**, **86 sơ đồ Visual Paradigm UML/ERD**, **61 UI Screen Layouts & 3 Screen Flows**, thiết kế ERD **61 bảng PostgreSQL (`<8ms` GIN Index trên 1,1M+ bản ghi đấu giá VPA)**, vòng đời **4-state FSM**, đối soát **VietQR Webhook (`<0.5s`) + khóa Redis 15 phút** và nghiệm thu **2.980 Test Cases (1.490 Unit + 1.490 System/UAT — 100% Pass)**.",
    descriptionEn:
      "End-to-end B2B/B2C digital transformation case study shipped as a live MVP in **30 days**: conducted stakeholder As-Is/To-Be discovery, standardized **61 Atomic FRs across 10 modules**, **57 Use Cases**, and **51 Business Rules**, modeled **86 Visual Paradigm (`.vpp`) UML/ERD diagrams**, designed **61 PostgreSQL tables (`<8ms` GIN Index across 1.1M+ VPA auction records)**, a **4-state Order FSM**, **`<0.5s` VietQR Webhook + 15m Redis Lock**, and verified **2,980 Test Cases (1,490 Unit + 1,490 System/UAT — 100% Passed)**.",
    techStack: [
      "61 Atomic FRs · 57 UCs · 51 BRs",
      "86 Visual Paradigm UML/ERD & 61 UI",
      "PostgreSQL ERD (61 Tables, <8ms)",
      "4-State Order FSM & VietQR <0.5s",
      "2,980 Test Cases (100% Pass + RTM)",
      ".NET 8 & React 19",
    ],
    githubUrl: "https://github.com/BienSoDep",
    liveUrl: "https://biensovip.com",
    baDocsUrl: "https://drive.google.com/drive/u/0/folders/1Co2k-tGTlGEEEJ1jY04arhtNMuqyW4gu",
    status: "Active",
    category: "ecommerce",
    tier: 1,
    challenge:
      "Chuyển đổi quy trình kinh doanh biển số sổ sách thủ công (As-Is) thành sàn giao dịch tự động (To-Be) trong đúng 30 ngày: chuẩn hóa 0 vi phạm Zero-'Manage' Rule trên 10 module, truy vấn 1,1M+ bản ghi dưới 8ms và đối soát cọc VietQR tức thì không bán trùng.",
    challengeVi:
      "Chuyển đổi quy trình kinh doanh biển số sổ sách thủ công (As-Is) thành sàn giao dịch tự động (To-Be) trong đúng 30 ngày: chuẩn hóa 0 vi phạm Zero-'Manage' Rule trên 10 module, truy vấn 1,1M+ bản ghi dưới 8ms và đối soát cọc VietQR tức thì không bán trùng.",
    challengeEn:
      "Transforming manual spreadsheet operations (As-Is) into an automated marketplace (To-Be) within 30 days: Zero-'Manage' Rule SRS across 10 modules, sub-8ms querying over 1.1M+ VPA auction records, and zero double-booking.",
    highlights: [
      "Hoàn thiện bộ Report 1–7 chuẩn Karl Wiegers (0 Zero-'Manage' Rule violations): 61 Atomic FRs trên 10 phân hệ, 57 Use Cases, 51 Business Rules & 61 UI Screen Layouts + 3 Screen Flows",
      "Thiết kế 86 sơ đồ Visual Paradigm (.vpp) (11 Use Case, 4 Arch/ERD, 10 Class, 61 Sequence) và CSDL 61 bảng PostgreSQL (<8ms GIN Index trên 1,1M+ bản ghi VPA đồng bộ theo lô phục hồi)",
      "Xây dựng máy trạng thái 4-state Order FSM, quy tắc định giá theo lịch sử đấu giá và đối soát cọc VietQR Webhook <0.5s + khóa Redis 15 phút",
      "Nghiệm thu 2.980 Test Cases (1.490 Unit + 1.490 System/UAT — 100% Pass) với Ma trận truy vết RTM 1-to-1 (WBS <-> SRS <-> SDD <-> Test)",
    ],
    highlightsVi: [
      "Hoàn thiện bộ Report 1–7 chuẩn Karl Wiegers (0 Zero-'Manage' Rule violations): 61 Atomic FRs trên 10 phân hệ, 57 Use Cases, 51 Business Rules & 61 UI Screen Layouts + 3 Screen Flows",
      "Thiết kế 86 sơ đồ Visual Paradigm (.vpp) (11 Use Case, 4 Arch/ERD, 10 Class, 61 Sequence) và CSDL 61 bảng PostgreSQL (<8ms GIN Index trên 1,1M+ bản ghi VPA đồng bộ theo lô phục hồi)",
      "Xây dựng máy trạng thái 4-state Order FSM, quy tắc định giá theo lịch sử đấu giá và đối soát cọc VietQR Webhook <0.5s + khóa Redis 15 phút",
      "Nghiệm thu 2.980 Test Cases (1.490 Unit + 1.490 System/UAT — 100% Pass) với Ma trận truy vết RTM 1-to-1 (WBS <-> SRS <-> SDD <-> Test)",
    ],
    highlightsEn: [
      "Delivered complete Report 1–7 suite (Karl Wiegers, 0 Zero-'Manage' violations): 61 Atomic FRs across 10 modules, 57 Use Cases, 51 Business Rules, and 61 UI layouts + 3 Screen Flows",
      "Authored 86 Visual Paradigm (.vpp) UML/ERD diagrams (11 Use Case, 4 Arch/ERD, 10 Class, 61 Sequence) and a 61-table PostgreSQL ERD (<8ms GIN index on 1.1M+ VPA rows with resumable batch sync)",
      "Designed a 4-state Order FSM, auction-backed Valuation Rule Engine, and <0.5s VietQR Webhook reconciliation with 15-minute Redis reservation locks",
      "Verified 2,980 Test Cases (1,490 Unit + 1,490 System/UAT — 100% Passed) under strict 1-to-1 RTM (WBS <-> SRS <-> SDD <-> Test)",
    ],
    screenshots: [BiensovipShot1, BiensovipShot2, BiensovipShot3, BiensovipShot4],
  },
  {
    id: 14,
    title: "BrandHub: Hệ Thống SaaS Đa Vai Trò Quản Trị Thương Hiệu & Xuất Bản AI",
    role: "Lead Business Analyst & QA/UAT Lead (Team of 5)",
    roleVi: "Lead Business Analyst & Trưởng Nhóm QA/UAT (Nhóm 5 thành viên)",
    roleEn: "Lead Business Analyst & QA/UAT Lead (Team of 5)",
    duration: "06/2026 – Hiện tại",
    image: BrandHubShot1,
    description:
      "Capstone & enterprise multi-role MarTech SaaS (`brandhub.id.vn`): authored **141 Atomic FRs**, **141 Use Cases (`UC-001`–`UC-141`)**, **65 Business Rules (`BR-01`–`BR-65`)**, and **60 Messages** across **6 roles** (`Guest`, `Owner`, `Manager`, `Creator`, `Client`, `Admin`), modeled **BPMN 2.0 3-step approvals** (`Package -> Campaign -> Task`) + **150+ Visual Paradigm figures** (`9 Class + 141 Sequence`), dual-database **97 PostgreSQL 17 tables + 52 MongoDB 7 collections**, Web + **79 React Native mobile screens**, **16 Jira Sprints (525 man-days)**, and verified **2,512 Unit & System/UAT Test Cases (100% Passed in Round 3)** + **320+ Playwright E2E suites**.",
    descriptionVi:
      "Hệ thống SaaS MarTech đa vai trò (`brandhub.id.vn` · SEP490 `SE_08`): chuẩn hóa bộ Report 1–7 gồm **141 Atomic FRs**, **141 Use Cases (`UC-001`–`UC-141`)**, **65 Business Rules (`BR-01`–`BR-65`)**, **60 Messages** trên **6 vai trò** (`Guest`, `Owner`, `Manager`, `Creator`, `Client`, `Admin`), mô hình hóa **BPMN 2.0 duyệt 3 bước** (`Package -> Campaign -> Task`), **150+ sơ đồ Visual Paradigm** (`9 Class + 141 Sequence`), CSDL kép **97 bảng PostgreSQL 17 + 52 collection MongoDB 7**, Web + **79 màn hình React Native Mobile**, **16 Sprint Jira (525 man-days)** và nghiệm thu **2.512 Test Cases Unit & UAT (100% Pass tại Vòng 3) + 320+ kịch bản Playwright E2E**.",
    descriptionEn:
      "Capstone & enterprise multi-role MarTech SaaS (`brandhub.id.vn`): authored **141 Atomic FRs**, **141 Use Cases (`UC-001`–`UC-141`)**, **65 Business Rules (`BR-01`–`BR-65`)**, and **60 Messages** across **6 roles** (`Guest`, `Owner`, `Manager`, `Creator`, `Client`, `Admin`), modeled **BPMN 2.0 3-step approvals** (`Package -> Campaign -> Task`) + **150+ Visual Paradigm figures** (`9 Class + 141 Sequence`), dual-database **97 PostgreSQL 17 tables + 52 MongoDB 7 collections**, Web + **79 React Native mobile screens**, **16 Jira Sprints (525 man-days)**, and verified **2,512 Unit & System/UAT Test Cases (100% Passed in Round 3)** + **320+ Playwright E2E suites**.",
    techStack: [
      "141 FRs · 141 UCs · 65 BRs · 60 Msgs",
      "BPMN 2.0 & 150+ Visual Paradigm UML",
      "Dual-DB: 97 PG 17 + 52 MongoDB 7",
      "Figma (Web & 79 Mobile Screens)",
      "2,512 TCs (100% R3) + 320+ E2E",
      "16 Jira Sprints (525 Man-Days)",
    ],
    githubUrl: "https://github.com/BrandHubOrganization/brandhub-infrastructure",
    liveUrl: "https://brandhub.id.vn",
    baDocsUrl: "https://drive.google.com/drive/folders/1CjfeDVfT30N12sL61ZIaIECzalY8bJIY?usp=sharing",
    status: "Active",
    category: "fullstack",
    tier: 1,
    challenge:
      "Chuẩn hóa vận hành rời rạc của agency đa khách hàng qua mô hình Package -> Campaign -> Task và quy trình duyệt 3 cấp trên 6 vai trò RBAC, đảm bảo 0% rớt bài đăng (RabbitMQ DLQ) và truy vết 100% giữa 141 Atomic FRs, 97 bảng PostgreSQL + 52 collection MongoDB cùng 79 màn hình Mobile.",
    challengeVi:
      "Chuẩn hóa vận hành rời rạc của agency đa khách hàng qua mô hình Package -> Campaign -> Task và quy trình duyệt 3 cấp trên 6 vai trò RBAC, đảm bảo 0% rớt bài đăng (RabbitMQ DLQ) và truy vết 100% giữa 141 Atomic FRs, 97 bảng PostgreSQL + 52 collection MongoDB cùng 79 màn hình Mobile.",
    challengeEn:
      "Unifying fragmented multi-client agency operations via a 3-step Package -> Campaign -> Task approval workflow across 6 RBAC roles, guaranteeing 0% publishing loss (RabbitMQ DLQ) and 100% traceability across 141 FRs, 149 database entities, and 79 Mobile screens.",
    highlights: [
      "Soạn thảo trọn bộ Report 1–7 chuẩn Karl Wiegers cho 6 vai trò (Guest, Owner, Manager, Creator, Client, Admin): 141 Atomic FRs, 141 Use Cases (UC-001–UC-141), 65 Business Rules (BR-01–BR-65) & 60 Messages",
      "Xây dựng 150+ sơ đồ Visual Paradigm (9 Class Diagrams + 141 Sequence Diagrams), BPMN 2.0 duyệt 3 bước và kiến trúc Dual-DB gồm 97 bảng PostgreSQL 17 + 52 collection MongoDB 7",
      "Điều phối 16 Sprint Jira (525 man-days) cho nhóm 5 kỹ sư bàn giao Web Portal (React 19), AI Reel Studio (HyperFrames/GSAP), Admin Revenue & A/B Funnels, OAuth đa trang & ứng dụng Mobile 79 màn hình",
      "Chủ trì 3 vòng kiểm thử với 2.512/2.512 Unit & System/UAT Test Cases đạt 100% Pass tại Vòng 3 cùng hơn 320 kịch bản Playwright E2E tự động",
    ],
    highlightsVi: [
      "Soạn thảo trọn bộ Report 1–7 chuẩn Karl Wiegers cho 6 vai trò (Guest, Owner, Manager, Creator, Client, Admin): 141 Atomic FRs, 141 Use Cases (UC-001–UC-141), 65 Business Rules (BR-01–BR-65) & 60 Messages",
      "Xây dựng 150+ sơ đồ Visual Paradigm (9 Class Diagrams + 141 Sequence Diagrams), BPMN 2.0 duyệt 3 bước và kiến trúc Dual-DB gồm 97 bảng PostgreSQL 17 + 52 collection MongoDB 7",
      "Điều phối 16 Sprint Jira (525 man-days) cho nhóm 5 kỹ sư bàn giao Web Portal (React 19), AI Reel Studio (HyperFrames/GSAP), Admin Revenue & A/B Funnels, OAuth đa trang & ứng dụng Mobile 79 màn hình",
      "Chủ trì 3 vòng kiểm thử với 2.512/2.512 Unit & System/UAT Test Cases đạt 100% Pass tại Vòng 3 cùng hơn 320 kịch bản Playwright E2E tự động",
    ],
    highlightsEn: [
      "Authored the full Report 1–7 suite (Karl Wiegers) across 6 roles: 141 Atomic FRs, 141 Use Cases (UC-001–UC-141), 65 Business Rules (BR-01–BR-65), and 60 Messages",
      "Produced 150+ Visual Paradigm UML diagrams (9 Class + 141 Sequence), BPMN 2.0 3-step approval flows, and a Dual-DB schema (97 PostgreSQL 17 tables + 52 MongoDB 7 collections)",
      "Managed 16 Jira Sprints (525 man-days) across a 5-engineer team shipping the React 19 Web Portal, AI Reel Studio (HyperFrames/GSAP), Admin Revenue & A/B Funnels, multi-Page OAuth & 79-screen Mobile app",
      "Executed 3 verification rounds reaching 2,512/2,512 passing Unit & System/UAT Test Cases (100% in Round 3) plus 320+ automated Playwright E2E suites",
    ],
    screenshots: [BrandHubShot1, BrandHubShot2],
  },
  {
    id: 11,
    title: "The MC Hub: Nền Tảng Luyện Giọng Nói & Đánh Giá Âm Học AI",
    role: "Lead Business Analyst & Product Lead (Team of 6)",
    roleVi: "Lead Business Analyst & Trưởng Nhóm Sản Phẩm (Nhóm 6 thành viên)",
    roleEn: "Lead Business Analyst & Product Lead (Team of 6)",
    duration: "01/2026 – 11/2026",
    image: McHubShot1,
    description:
      "Commercial EdTech SaaS onboarding **87 registered MCs** and **2,400+ practice sessions** (`101` voice exercises across 6 MC specialties): conducted domain discovery with professional MCs (50+ user surveys), standardized **116 Atomic FRs**, **65 Business Rules**, and **60 Messages** across **9 Subsystems**, modeled **143 Visual Paradigm UML 2.5 diagrams** (`116 Sequence`, `12 Class/DB`), **116 UI Screen Layouts**, **51 MongoDB Collections**, **5 PayOS subscription tiers**, a **10-metric acoustic scoring rubric**, and verified **2,088 Unit & System/UAT Test Cases (100% Passed)**.",
    descriptionVi:
      "Nền tảng EdTech SaaS thu hút **87 MC đăng ký** và **2.400+ phiên luyện tập** (`101` bài luyện giọng qua 6 chuyên ngành MC): khảo sát thực tế `50+` MC chuyên nghiệp, chuẩn hóa bộ Report 1–7 gồm **116 Atomic FRs**, **65 Business Rules**, **60 Messages** trên **9 phân hệ**, dựng **143 sơ đồ Visual Paradigm UML 2.5** (`116 Sequence`, `12 Class/DB`), **116 UI Screen Layouts**, **51 MongoDB Collections**, **5 gói thuê bao PayOS**, **ma trận chấm điểm 10 chỉ số âm học** và nghiệm thu **2.088 Test Cases Unit & UAT (100% Pass)**.",
    descriptionEn:
      "Commercial EdTech SaaS onboarding **87 registered MCs** and **2,400+ practice sessions** (`101` voice exercises across 6 MC specialties): conducted domain discovery with professional MCs (50+ user surveys), standardized **116 Atomic FRs**, **65 Business Rules**, and **60 Messages** across **9 Subsystems**, modeled **143 Visual Paradigm UML 2.5 diagrams** (`116 Sequence`, `12 Class/DB`), **116 UI Screen Layouts**, **51 MongoDB Collections**, **5 PayOS subscription tiers**, a **10-metric acoustic scoring rubric**, and verified **2,088 Unit & System/UAT Test Cases (100% Passed)**.",
    techStack: [
      "116 FRs · 65 BRs · 60 Msgs (9 Modules)",
      "143 Visual Paradigm UML 2.5 & 116 UI",
      "51 MongoDB Collections & 5 PayOS Tiers",
      "10-Metric Acoustic Scoring Rubric",
      "2,088 Test Cases (100% Pass)",
      "87 MCs · 2,400+ Sessions · 101 Exercises",
    ],
    githubUrl: "https://github.com/The-MC-Hub/MC_Voice_Training_Backend",
    liveUrl: "https://mc-voice-training.vercel.app/",
    status: "Active",
    category: "fullstack",
    tier: 1,
    challenge:
      "Chuyển hóa tiêu chuẩn đánh giá giọng nói cảm tính của chuyên gia đào tạo MC thành bộ đặc tả định lượng gồm 116 Atomic FRs trên 9 phân hệ, hiệu chỉnh thang chấm 10 chỉ số âm học DSP theo dải giọng nam/nữ và mô hình 5 gói thuê bao PayOS.",
    challengeVi:
      "Chuyển hóa tiêu chuẩn đánh giá giọng nói cảm tính của chuyên gia đào tạo MC thành bộ đặc tả định lượng gồm 116 Atomic FRs trên 9 phân hệ, hiệu chỉnh thang chấm 10 chỉ số âm học DSP theo dải giọng nam/nữ và mô hình 5 gói thuê bao PayOS.",
    challengeEn:
      "Translating subjective vocal coaching rubrics into a deterministic 116-FR specification across 9 subsystems, calibrating a 10-metric acoustic scoring model per speaker gender baseline alongside 5 PayOS subscription tiers.",
    highlights: [
      "Khảo sát 50+ MC để chuẩn hóa 116 Atomic FRs, 65 Business Rules, 60 Messages trên 9 phân hệ và thu hút 87 MC đăng ký cùng 2.400+ lượt luyện tập",
      "Hoàn thiện 143 sơ đồ Visual Paradigm UML 2.5 (116 Sequence, 12 Class/DB) & 116 UI Screen Layouts phục vụ 101 bài tập ở 6 chuyên ngành MC",
      "Thiết kế 51 MongoDB Collections, ma trận chấm 10 chỉ số âm học DSP + Faster-Whisper và 5 gói thuê bao thanh toán qua PayOS",
      "Nghiệm thu trọn vẹn 2.088 Unit & System/UAT Test Cases (100% Pass) trước khi vận hành thương mại",
    ],
    highlightsVi: [
      "Khảo sát 50+ MC để chuẩn hóa 116 Atomic FRs, 65 Business Rules, 60 Messages trên 9 phân hệ và thu hút 87 MC đăng ký cùng 2.400+ lượt luyện tập",
      "Hoàn thiện 143 sơ đồ Visual Paradigm UML 2.5 (116 Sequence, 12 Class/DB) & 116 UI Screen Layouts phục vụ 101 bài tập ở 6 chuyên ngành MC",
      "Thiết kế 51 MongoDB Collections, ma trận chấm 10 chỉ số âm học DSP + Faster-Whisper và 5 gói thuê bao thanh toán qua PayOS",
      "Nghiệm thu trọn vẹn 2.088 Unit & System/UAT Test Cases (100% Pass) trước khi vận hành thương mại",
    ],
    highlightsEn: [
      "Surveyed 50+ MCs to formalize 116 Atomic FRs, 65 Business Rules, and 60 Messages across 9 subsystems, reaching 87 registered MCs and 2,400+ sessions",
      "Authored 143 Visual Paradigm UML 2.5 diagrams (116 Sequence, 12 Class/DB) and 116 UI Screen Layouts across 101 voice exercises & 6 specialties",
      "Structured 51 MongoDB Collections, a 10-metric acoustic DSP + Whisper rubric, and 5 PayOS subscription tiers",
      "Verified 2,088 Unit & System/UAT Test Cases (100% Passed) prior to commercial launch",
    ],
    screenshots: [McHubShot1, McHubShot2, McHubShot3],
  },
  {
    id: 1,
    title: "Job Finder: Nền Tảng Tuyển Dụng & Chấm Khớp CV Bằng AI (3-Tier)",
    role: "IT Business Analyst & Backend Lead (Team of 6)",
    roleVi: "IT Business Analyst & Trưởng Nhóm Backend (Nhóm 6 thành viên)",
    roleEn: "IT Business Analyst & Backend Lead (Team of 6)",
    duration: "05/2025 – 11/2026",
    image: JobFinderShot2,
    description:
      "3-actor recruitment platform (`Candidate`, `Employer`, `Admin`): authored **56 Atomic FRs** (Zero-'Manage' Rule), **Planguage NFRs**, and a **65-code Message Catalog**, modeled **81 Visual Paradigm diagrams** (`10 Class`, `56 Sequence`, Physical ERD of **42 PostgreSQL 16 tables**) + **56 Full-HD UI Guides & 3 Screen Flows**, benchmarked AI CV–JD matching (`Gemini 1.5 Flash + Cosine Similarity`: **`P@5 = 89.6%`**, **`NDCG@10 = 0.91`**, `0.0%` hallucination at `1.2s/CV`), specified **PayOS VIP Webhooks**, and verified a **6-way 1-to-1 RTM across 1,292 Unit & System/UAT Test Cases (100% Passed)**.",
    descriptionVi:
      "Nền tảng tuyển dụng 3 tác nhân (`Candidate`, `Employer`, `Admin`): chuẩn hóa bộ Report 1–7 gồm **56 Atomic FRs** (Zero-'Manage' Rule), **Planguage NFRs**, **bộ 65 mã thông báo**, **81 sơ đồ Visual Paradigm** (`10 Class`, `56 Sequence`, ERD vật lý **42 bảng PostgreSQL 16**), **56 tài liệu giao diện Full-HD & 3 Screen Flows**, đánh giá chuẩn AI khớp CV–JD (`Gemini 1.5 Flash + Cosine Similarity`: **`P@5 = 89,6%`**, **`NDCG@10 = 0,91`**, `0,0%` ảo giác trong `1,2s/CV`), luồng **PayOS VIP Webhook** và **ma trận RTM 6 chiều 1-to-1 trên 1.292 Test Cases (100% Pass)**.",
    descriptionEn:
      "3-actor recruitment platform (`Candidate`, `Employer`, `Admin`): authored **56 Atomic FRs** (Zero-'Manage' Rule), **Planguage NFRs**, and a **65-code Message Catalog**, modeled **81 Visual Paradigm diagrams** (`10 Class`, `56 Sequence`, Physical ERD of **42 PostgreSQL 16 tables**) + **56 Full-HD UI Guides & 3 Screen Flows**, benchmarked AI CV–JD matching (`Gemini 1.5 Flash + Cosine Similarity`: **`P@5 = 89.6%`**, **`NDCG@10 = 0.91`**, `0.0%` hallucination at `1.2s/CV`), specified **PayOS VIP Webhooks**, and verified a **6-way 1-to-1 RTM across 1,292 Unit & System/UAT Test Cases (100% Passed)**.",
    techStack: [
      "56 Atomic FRs · Planguage NFRs · 65 Msgs",
      "81 Visual Paradigm UML & 42 PG 16 Tables",
      "AI CV–JD: P@5=89.6% · NDCG@10=0.91",
      "1,292 Test Cases & 6-Way 1-to-1 RTM",
      "PayOS Webhook & TipTap CV Builder",
      "Spring Boot 3 & React 18",
    ],
    githubUrl: "https://github.com/SWPGr/be-jobfinder",
    liveUrl: "https://fe-jobfinder.vercel.app/",
    status: "Completed",
    category: "fullstack",
    tier: 1,
    challenge:
      "Đồng bộ luồng nghiệp vụ tuyển dụng đa tác nhân (Candidate, Employer, Admin) với kiểm soát ảo giác AI khi chấm khớp CV–JD (`0.0%` hallucination), thiết kế ERD 42 bảng PostgreSQL 16 chuẩn hóa và đảm bảo truy vết 6 chiều 1-to-1 trên 1.292 ca kiểm thử.",
    challengeVi:
      "Đồng bộ luồng nghiệp vụ tuyển dụng đa tác nhân (Candidate, Employer, Admin) với kiểm soát ảo giác AI khi chấm khớp CV–JD (`0.0%` hallucination), thiết kế ERD 42 bảng PostgreSQL 16 chuẩn hóa và đảm bảo truy vết 6 chiều 1-to-1 trên 1.292 ca kiểm thử.",
    challengeEn:
      "Orchestrating a 3-actor hiring workflow with zero-hallucination AI CV-JD matching, a normalized 42-table PostgreSQL 16 schema, automated PayOS VIP billing, and 6-way 1-to-1 RTM governance across 1,292 test cases.",
    highlights: [
      "Biên soạn 56 Atomic FRs (Zero-'Manage' Rule), Planguage NFRs, bảng 65 mã thông báo và 56 Full-HD UI Guides + 3 Actor Screen Flows cho Candidate, Employer & Admin",
      "Thiết kế 81 sơ đồ Visual Paradigm (10 Class, 56 Sequence, Physical ERD 42 bảng PostgreSQL 16) cùng luồng thanh toán gói VIP tự động PayOS Webhook",
      "Đo lường chất lượng AI CV–JD Matching (Gemini 1.5 Flash + Cosine Similarity): P@5 = 89,6%, NDCG@10 = 0,91, 0,0% ảo giác, tốc độ 1,2s/CV",
      "Thiết lập Ma trận truy vết RTM 6 chiều 1-to-1 và nghiệm thu 1.292 Unit & System/UAT Test Cases (100% Pass)",
    ],
    highlightsVi: [
      "Biên soạn 56 Atomic FRs (Zero-'Manage' Rule), Planguage NFRs, bảng 65 mã thông báo và 56 Full-HD UI Guides + 3 Actor Screen Flows cho Candidate, Employer & Admin",
      "Thiết kế 81 sơ đồ Visual Paradigm (10 Class, 56 Sequence, Physical ERD 42 bảng PostgreSQL 16) cùng luồng thanh toán gói VIP tự động PayOS Webhook",
      "Đo lường chất lượng AI CV–JD Matching (Gemini 1.5 Flash + Cosine Similarity): P@5 = 89,6%, NDCG@10 = 0,91, 0,0% ảo giác, tốc độ 1,2s/CV",
      "Thiết lập Ma trận truy vết RTM 6 chiều 1-to-1 và nghiệm thu 1.292 Unit & System/UAT Test Cases (100% Pass)",
    ],
    highlightsEn: [
      "Authored 56 Atomic FRs (Zero-'Manage' Rule), Planguage NFRs, a 65-code Message Catalog, and 56 Full-HD UI Guides + 3 Actor Screen Flows",
      "Produced 81 Visual Paradigm diagrams (10 Class, 56 Sequence, Physical ERD of 42 PostgreSQL 16 tables) and PayOS VIP billing webhooks",
      "Benchmarked AI CV-JD matching (Gemini 1.5 Flash + Cosine Similarity) to P@5 = 89.6%, NDCG@10 = 0.91, and 0.0% hallucination at 1.2s/CV",
      "Enforced a 6-way 1-to-1 RTM with 1,292 passing Unit & System/UAT Test Cases (100% Passed)",
    ],
    screenshots: [JobFinderShot2, JobFinderShot1, JobFinderLogoShot],
  },
  {
    id: 24,
    title: "ThreadLearn AI: Hệ Thống Nghiên Cứu & Vá Lỗi Bất Đồng Bộ JS (ICTA 2026)",
    role: "Research Analyst & AI Pipeline Co-Author (ICTA 2026)",
    roleVi: "Phân Tích Dữ Liệu Nghiên Cứu & Đồng Tác Giả ICTA 2026",
    roleEn: "Research Analyst & AI Pipeline Co-Author (ICTA 2026)",
    duration: "06/2026 – 07/2026",
    image: ThreadLearnShot1,
    description:
      "Accepted **ICTA 2026** international research platform: structured a **2,050-document** `BM25 + AST` Hybrid RAG knowledge corpus and evaluated a **300-case quantitative benchmark** across 8 JavaScript concurrency defect categories, fine-tuning **Qwen2.5-Coder 1.5B + QLoRA** to achieve **73.3% fix accuracy** vs. **GPT-3.5-turbo's 65.0%** (~125x fewer parameters), served via **Python FastAPI, JWT, Redis, and MongoDB**.",
    descriptionVi:
      "Công trình nghiên cứu được chấp nhận tại hội nghị quốc tế **ICTA 2026**: xây dựng kho tri thức **Hybrid RAG (`BM25 + AST`) gồm 2.050 tài liệu** và thiết kế bộ **benchmark định lượng 300 ca** trên 8 nhóm lỗi bất đồng bộ JavaScript, tinh chỉnh **Qwen2.5-Coder 1.5B + QLoRA** đạt **73,3% độ chính xác**, vượt **GPT-3.5-turbo (65,0%)** dù nhỏ hơn ~125 lần, vận hành qua **FastAPI, JWT, Redis và MongoDB**.",
    descriptionEn:
      "Accepted **ICTA 2026** international research platform: structured a **2,050-document** `BM25 + AST` Hybrid RAG knowledge corpus and evaluated a **300-case quantitative benchmark** across 8 JavaScript concurrency defect categories, fine-tuning **Qwen2.5-Coder 1.5B + QLoRA** to achieve **73.3% fix accuracy** vs. **GPT-3.5-turbo's 65.0%** (~125x fewer parameters), served via **Python FastAPI, JWT, Redis, and MongoDB**.",
    techStack: [
      "ICTA 2026 Accepted Publication",
      "300-Case Benchmark (8 JS Defect Types)",
      "2,050-Doc Hybrid RAG (BM25 + AST)",
      "73.3% Accuracy vs GPT-3.5 65.0%",
      "Qwen2.5-Coder 1.5B & QLoRA",
      "Python FastAPI, Redis & MongoDB",
    ],
    githubUrl: "https://github.com/ThreadLearn/ThreadLearn_AI_Trainning",
    liveUrl: "https://threadlearn.vercel.app/",
    status: "Completed",
    category: "ai",
    tier: 1,
    challenge:
      "Các công cụ phân tích tĩnh như ESLint chỉ cảnh báo mà không tự vá lỗi race-condition, trong khi LLM thương mại cỡ lớn tốn chi phí và dễ bịa tên hàm API. Nhóm xây dựng quy trình đánh giá 300 ca định lượng và mô hình 1.5B gắn chặt truy xuất AST + BM25.",
    challengeVi:
      "Các công cụ phân tích tĩnh như ESLint chỉ cảnh báo mà không tự vá lỗi race-condition, trong khi LLM thương mại cỡ lớn tốn chi phí và dễ bịa tên hàm API. Nhóm xây dựng quy trình đánh giá 300 ca định lượng và mô hình 1.5B gắn chặt truy xuất AST + BM25.",
    challengeEn:
      "Static linters flag warnings without patching concurrency bugs, while large commercial LLMs hallucinate APIs. We designed a 300-case quantitative benchmark and grounded a 1.5B model with BM25 + AST retrieval.",
    highlights: [
      "Công bố khoa học được chấp nhận tại hội nghị quốc tế ICTA 2026 (Đồng tác giả & Phân tích dữ liệu thực nghiệm)",
      "Thiết kế benchmark định lượng 300 ca trên 8 nhóm lỗi bất đồng bộ JavaScript, đạt độ chính xác 73,3% (vượt GPT-3.5-turbo 65,0%)",
      "Chuẩn hóa kho tri thức 2.050 tài liệu cho pipeline Hybrid RAG (BM25 + AST Identifier Extraction) nhằm kiểm soát 0% ảo giác API",
    ],
    highlightsVi: [
      "Công bố khoa học được chấp nhận tại hội nghị quốc tế ICTA 2026 (Đồng tác giả & Phân tích dữ liệu thực nghiệm)",
      "Thiết kế benchmark định lượng 300 ca trên 8 nhóm lỗi bất đồng bộ JavaScript, đạt độ chính xác 73,3% (vượt GPT-3.5-turbo 65,0%)",
      "Chuẩn hóa kho tri thức 2.050 tài liệu cho pipeline Hybrid RAG (BM25 + AST Identifier Extraction) nhằm kiểm soát 0% ảo giác API",
    ],
    highlightsEn: [
      "Co-authored research paper accepted at the ICTA 2026 international conference",
      "Built a 300-case quantitative benchmark across 8 JS concurrency defect categories, reaching 73.3% accuracy vs. GPT-3.5-turbo's 65.0%",
      "Structured a 2,050-document corpus for Hybrid RAG (BM25 + AST extraction) to eliminate API hallucinations",
    ],
    screenshots: [ThreadLearnShot1, ThreadLearnShot2],
  },
];

// ============================================================================
// CURATED HIGH-SIGNAL CERTIFICATIONS (12 BA, PM, DATA & ENTERPRISE CREDENTIALS)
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
      "Chứng nhận hoàn thành xuất sắc kỳ thực tập doanh nghiệp **On-the-Job Training (OJT)** tại **FPT Software Miền Trung** (08/2025 – 12/2025) với nghiệp vụ Agile/Scrum, SQL và Postman API.",
    descriptionEn:
      "Certified distinction completion of the enterprise **On-the-Job Training (OJT)** software engineering internship at **FPT Software** (08/2025 – 12/2025).",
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
      "Co-authored international research paper accepted at **ICTA 2026** on *ThreadLearn: AI Race-Condition Detector & Fix Suggestion Engine* (`2,050-doc BM25 + AST RAG` & `300-case benchmark`), achieving `73.3%` accuracy vs. `GPT-3.5-turbo`'s `65.0%`.",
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
// CURATED STAKEHOLDER COMMUNICATION & LEADERSHIP ACTIVITIES (5 ITEMS)
// ============================================================================
export const activities = [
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
    id: 1,
    title: "Program Lead & Coordinator — The Dreamers Charity Organization",
    titleVi: "Trưởng Ban Tổ Chức & Điều Phối — Tổ Chức Thiện Nguyện The Dreamers",
    titleEn: "Program Lead & Coordinator — The Dreamers Charity Organization",
    role: "Program Lead (30+ Volunteers)",
    roleVi: "Trưởng ban điều hành (30+ Tình nguyện viên)",
    roleEn: "Program Lead (30+ Volunteers)",
    duration: "06/2024 – Hiện tại",
    organization: "The Dreamers Organization",
    image: DuAnDreamHighImage,
    description:
      "Recruited and coordinate **30+ student volunteers** delivering free coding (`Scratch`), math, English, and communication classes to orphaned children in Da Nang (including Hoa Mai Orphanage, Dream High, and Tet Hy Vong).",
    descriptionVi:
      "Tuyển dụng và trực tiếp điều hành **hơn 30 tình nguyện viên sinh viên** tổ chức các lớp dạy miễn phí Tin học (`Scratch`), Toán, Tiếng Anh và kỹ năng giao tiếp cho trẻ em mồ côi tại Mái ấm Hoa Mai, Đà Nẵng (chuỗi dự án *Dream High*, *Tết Hy Vọng*).",
    descriptionEn:
      "Recruited and coordinate **30+ student volunteers** delivering free coding (`Scratch`), math, English, and communication classes to orphaned children in Da Nang (including Hoa Mai Orphanage, Dream High, and Tet Hy Vong).",
    status: "Active",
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
  { name: "BPMN 2.0 & VP UML (460+)", color: "from-yellow-500 to-amber-600", level: 92 },
  { name: "User Stories & AC", color: "from-emerald-500 to-teal-600", level: 92 },
  { name: "Figma Wireframing", color: "from-pink-500 to-rose-600", level: 90 },
  { name: "SQL (CTE & Window Fn)", color: "from-blue-600 to-sky-700", level: 90 },
  { name: "PostgreSQL (97 Tables)", color: "from-sky-500 to-blue-600", level: 90 },
  { name: "UAT & Test Design (8,872)", color: "from-emerald-500 to-green-700", level: 92 },
  { name: "Jira & Confluence (16 Sprints)", color: "from-blue-500 to-blue-700", level: 92 },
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
    desc: "5 Flagship BA case studies, 374 Atomic FRs & 8,872 test cases",
    icon: <FaLaptopCode />,
    path: "/projects",
  },
  {
    title: "Achievements",
    desc: "12 BA/PM/Data credentials, FPT GPA 3.4/4.0 & SIT Singapore #1",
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
    desc: "Karl Wiegers SRS, BPMN/FSM modeling & BA case studies",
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
      "Trực tiếp khảo sát yêu cầu khách hàng doanh nghiệp, phân tích As-Is / To-Be, biên soạn BRD/SRS (374 Atomic FRs theo chuẩn Karl Wiegers), mô hình hóa BPMN 2.0, 460+ sơ đồ Visual Paradigm UML/ERD và máy trạng thái 4-state FSM. Điều phối 16 Sprint Jira (525 man-days) và chủ trì nghiệm thu 8.872 Test Cases (2.980 Biensovip, 2.512 BrandHub, 2.088 The MC Hub, 1.292 Job Finder).",
    skills: [
      "BRD / SRS (374 Atomic FRs)",
      "BPMN 2.0, 460+ VP UML & FSM",
      "Figma Wireframing (79+ Screens)",
      "SQL (97 PG + 52 MongoDB)",
      "UAT Sign-off (8,872 TCs)",
      "16 Jira Sprints (525 Man-Days)",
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
    title: "The Dreamers Coordinator (30+ Members)",
    description: "Built and coordinate a 30+ volunteer team teaching free coding and English classes to orphaned children.",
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
    label: "BA Flagships",
    value: `${TOTAL_PROJECTS}`,
    icon: FaCode,
    color: "text-green-600",
  },
  {
    label: "Verified Credentials",
    value: `${TOTAL_CERTIFICATES}`,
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
    label: "BRD / SRS (374 Atomic FRs) & User Stories",
    category: "Business Analysis",
    proficiency: 94,
    projectIds: [26, 14, 11, 1],
  },
  {
    id: "bpmn-uml",
    label: "BPMN 2.0, VP UML (460+) & 4-State FSM",
    category: "Process Modeling",
    proficiency: 92,
    projectIds: [26, 14, 11, 1],
  },
  {
    id: "figma-ux",
    label: "Figma Wireframing & UI/UX Prototyping",
    category: "Product & UX",
    proficiency: 90,
    projectIds: [14, 26, 11, 1],
  },
  {
    id: "qa-testing",
    label: "UAT (8,872 TCs), Postman API & Playwright E2E",
    category: "UAT & QA",
    proficiency: 92,
    projectIds: [14, 26, 11, 1, 24],
  },
  {
    id: "postgresql",
    label: "SQL (CTE, Window Fn) & ERD (97 PG Tables)",
    category: "Data & SQL",
    proficiency: 90,
    projectIds: [26, 14, 1],
  },
  {
    id: "google-maps",
    label: "Fintech Payment Flows (VietQR / PayOS)",
    category: "Domain",
    proficiency: 92,
    projectIds: [26, 11, 1],
  },
  {
    id: "spring-boot",
    label: "Java 21 & Spring Boot Architecture",
    category: "Tech Literacy",
    proficiency: 88,
    projectIds: [14, 11, 1, 24],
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
    projectIds: [26, 14, 11, 1],
  },
  {
    id: "python",
    label: "AI / RAG Workflow & Data Analytics",
    category: "AI & Data",
    proficiency: 86,
    projectIds: [24, 14, 11, 1],
  },
];
