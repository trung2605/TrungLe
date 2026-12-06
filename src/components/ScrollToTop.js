import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

/**
 * Route metadata mapping for Vietnamese and English
 */
const ROUTE_SEO = {
  "/": {
    titleVi: "Lê Trí Trung (Le Tri Trung) — IT Business Analyst & Product Team Lead | Portfolio",
    titleEn: "Le Tri Trung (Lê Trí Trung) — IT Business Analyst & Product Team Lead | Portfolio",
    descVi: "Portfolio chính thức của Lê Trí Trung (IT Business Analyst & Product Team Lead tại SynapForge Solutions). Chuyên khảo sát nghiệp vụ, mô hình hóa BPMN 2.0/UML/FSM, đặc tả SRS (370+ Atomic FRs), SQL/ERD 61 bảng và điều phối 2.500+ ca UAT (Biensovip.com, BrandHub, The MC Hub).",
    descEn: "Official Business Analyst portfolio of Le Tri Trung — IT Business Analyst & Product Team Lead at SynapForge Solutions. Specialized in requirements elicitation, BPMN 2.0/UML/FSM modeling, 370+ Atomic FRs SRS, 61-table SQL/ERD, and 2,500+ UAT test cases.",
    keywords: "Lê Trí Trung, Le Tri Trung, IT Business Analyst, Business Analyst Portfolio, Product Analyst, SRS Karl Wiegers, BPMN 2.0, UML, SQL, UAT, Biensovip, BrandHub, The MC Hub"
  },
  "/dich-vu": {
    titleVi: "Dịch Vụ Thiết Kế Website & Tự Động Hóa SaaS | Team 5 Kỹ Sư Đà Nẵng",
    titleEn: "Web Development & SaaS Automation Services | Da Nang 5-Dev Team",
    descVi: "Dịch vụ phát triển website và giải pháp SaaS Automation tinh gọn từ Team 5 Kỹ Sư Đà Nẵng: VietQR 0đ phí, quản lý kho 8ms, đồng bộ 5 mạng xã hội và CSKH tự động 24/7.",
    descEn: "Turnkey web systems & SaaS automation by our 5-engineer bench: 0% fee VietQR reconciliation, 8ms Redis stock locking, 5-social omnichannel auto-publishing, and 24/7 AI advisory.",
    keywords: "thiết kế website Đà Nẵng, tự động hóa SaaS, VietQR đối soát tự động, AI Agent bán hàng, BrandHub, Biensovip, lập trình web doanh nghiệp"
  },
  "/services": {
    titleVi: "Dịch Vụ Thiết Kế Website & Tự Động Hóa SaaS | Team 5 Kỹ Sư Đà Nẵng",
    titleEn: "Web Development & SaaS Automation Services | Da Nang 5-Dev Team",
    descVi: "Dịch vụ phát triển website và giải pháp SaaS Automation tinh gọn từ Team 5 Kỹ Sư Đà Nẵng: VietQR 0đ phí, quản lý kho 8ms, đồng bộ 5 mạng xã hội và CSKH tự động 24/7.",
    descEn: "Turnkey web systems & SaaS automation by our 5-engineer bench: 0% fee VietQR reconciliation, 8ms Redis stock locking, 5-social omnichannel auto-publishing, and 24/7 AI advisory.",
    keywords: "thiết kế website Đà Nẵng, tự động hóa SaaS, VietQR đối soát tự động, AI Agent bán hàng, BrandHub, Biensovip, lập trình web doanh nghiệp"
  },
  "/projects": {
    titleVi: "10 Case Study Nghiệp Vụ BA & Hệ Thống Thực Tế | Lê Trí Trung",
    titleEn: "10 Business Analysis Case Studies & Production Systems | Le Tri Trung",
    descVi: "Danh mục 10 Case Study phân tích nghiệp vụ phần mềm (BRD/SRS, BPMN 2.0, UML, FSM, SQL ERD, UAT) và hệ thống vận hành thực tế: Biensovip.com, BrandHub, The MC Hub, Job Finder.",
    descEn: "10 curated Business Analyst case studies (SRS, BPMN 2.0, UML, FSM, SQL ERD, UAT) and live systems: Biensovip.com, BrandHub, The MC Hub, and Job Finder.",
    keywords: "BA Case Study, SRS mẫu, BPMN 2.0, Biensovip, BrandHub, The MC Hub, IT Business Analyst"
  },
  "/projects/26": {
    titleVi: "Biensovip.com — Case Study IT BA: 57 Use Cases, 4-State FSM & VietQR | Lê Trí Trung",
    titleEn: "Biensovip.com — IT BA Case Study: 57 Use Cases, 4-State FSM & VietQR | Le Tri Trung",
    descVi: "Hồ sơ nghiệp vụ BA sàn Biensovip.com: 57 Use Cases, 51 Business Rules, máy trạng thái giữ chỗ 4-state FSM, 61 bảng PostgreSQL (<8ms) và đối soát VietQR <0.5s.",
    descEn: "IT Business Analyst case study of Biensovip.com: 57 Use Cases, 51 Business Rules, 4-state reservation FSM, 61 PostgreSQL tables, and zero-fee VietQR reconciliation.",
    keywords: "Biensovip BA case study, 57 Use Cases, 4-state FSM, PostgreSQL ERD, VietQR webhook"
  },
  "/projects/14": {
    titleVi: "BrandHub — Case Study IT BA: 141 Atomic FRs, BPMN 2.0 & 2.500+ UAT | Lê Trí Trung",
    titleEn: "BrandHub — IT BA Case Study: 141 Atomic FRs, BPMN 2.0 & 2,500+ UAT | Le Tri Trung",
    descVi: "Hồ sơ phân tích nghiệp vụ BrandHub: Chuẩn hóa SRS 141 Atomic FRs, mô hình hóa BPMN 2.0 đa kênh 5 MXH, thiết kế 79 màn hình di động và nghiệm thu 2.500+ kịch bản UAT.",
    descEn: "IT Business Analyst case study of BrandHub: 141 Atomic FRs SRS, 5-social BPMN 2.0 workflows, 79 mobile screens, and 2,500+ UAT test scenarios.",
    keywords: "BrandHub BA case study, 141 Atomic FRs, BPMN 2.0, UAT RTM, Omnichannel SaaS"
  },
  "/about": {
    titleVi: "Giới Thiệu Lê Trí Trung — IT Business Analyst & Product Team Lead",
    titleEn: "About Le Tri Trung — IT Business Analyst & Product Team Lead",
    descVi: "Hồ sơ năng lực Lê Trí Trung — IT Business Analyst & Trưởng nhóm Sản phẩm tại SynapForge Solutions, thực tập sinh FPT Software, Quán quân Hackathon tại SIT Singapore 2026, GPA 3.4/4.0 Đại học FPT.",
    descEn: "Background of Le Tri Trung — IT Business Analyst & Product Team Lead at SynapForge Solutions, FPT Software OJT alumnus, SIT Singapore Hackathon Champion 2026, FPT University GPA 3.4/4.0.",
    keywords: "Lê Trí Trung Business Analyst, IT BA TP.HCM, IT BA Đà Nẵng, Đại học FPT GPA 3.4, SIT Singapore Hackathon"
  },
  "/achievements": {
    titleVi: "Học Vấn, Giải Thưởng Quốc Tế & Chứng Chỉ | Lê Trí Trung (IT BA)",
    titleEn: "Education, International Honors & Certifications | Le Tri Trung (IT BA)",
    descVi: "Tổng hợp học vấn Đại học FPT (GPA 3.4/4.0), Quán quân Hackathon tại SIT Singapore 2026, Đồng tác giả bài báo quốc tế ICTA 2026, IELTS 6.0 và 7 chứng chỉ chuyên môn.",
    descEn: "Academic and honor dossier: FPT University (GPA 3.4/4.0), SIT Singapore Hackathon Winner 2026, ICTA 2026 Co-Author, IELTS 6.0, and 7 professional certifications.",
    keywords: "học vấn Lê Trí Trung, SIT Singapore Hackathon, ICTA 2026, IELTS 6.0, Đại học FPT"
  },
  "/blog": {
    titleVi: "Góc Nhìn Nghiệp Vụ BA, Dữ Liệu & Hệ Thống | Lê Trí Trung",
    titleEn: "Business Analysis, Data & System Notes | Le Tri Trung",
    descVi: "11 bài viết phân tích thực tế về đặc tả SRS, máy trạng thái giao dịch, đối soát thanh toán VietQR, thiết kế dữ liệu PostgreSQL và điều phối UAT.",
    descEn: "11 practical notes on SRS documentation, transaction state machines, VietQR reconciliation workflows, PostgreSQL modeling, and UAT governance.",
    keywords: "blog Business Analyst, viết SRS, BPMN 2.0, VietQR workflow, PostgreSQL ERD"
  },
  "/contact": {
    titleVi: "Liên Hệ Tuyển Dụng Business Analyst & Trao Đổi Dự Án | Lê Trí Trung",
    titleEn: "Contact for Business Analyst Roles & Collaboration | Le Tri Trung",
    descVi: "Kết nối trực tiếp với Lê Trí Trung cho cơ hội tuyển dụng IT Business Analyst / Product Analyst tại TP.HCM & Đà Nẵng hoặc hợp tác phân tích nghiệp vụ sản phẩm.",
    descEn: "Connect directly with Le Tri Trung for IT Business Analyst / Product Analyst interviews in HCMC & Da Nang or product requirements collaboration.",
    keywords: "tuyển dụng IT Business Analyst, liên hệ Lê Trí Trung, phỏng vấn BA TP.HCM Đà Nẵng"
  },
  "/resume": {
    titleVi: "CV IT Business Analyst & Kho Hồ Sơ SRS / BPMN / UAT | Lê Trí Trung",
    titleEn: "IT Business Analyst CV & SRS / BPMN / UAT Dossier | Le Tri Trung",
    descVi: "Xem và tải CV IT Business Analyst (Tiếng Việt & Tiếng Anh) cùng kho Google Drive mẫu tài liệu thực tế: 370+ Atomic FRs SRS, BPMN 2.0, 139 UML, ERD và 2.500+ ca UAT.",
    descEn: "View and download Le Tri Trung's IT Business Analyst CV (EN/VI) and public Google Drive portfolio of SRS (370+ FRs), BPMN 2.0, UML, ERD, and UAT deliverables.",
    keywords: "CV IT Business Analyst, CV Lê Trí Trung, mẫu tài liệu SRS BPMN UAT, Business Analyst Resume"
  }
};

/**
 * ScrollToTop component ensures:
 * 1. Window scrolls to top or target hash on route changes.
 * 2. Document title, meta description, and Open Graph tags update dynamically for SEO.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const { i18n } = useTranslation();
  const isEn = (i18n?.language || 'vi').startsWith('en');

  // Dynamic SEO & Title Management
  useEffect(() => {
    // 1. Determine base route info
    let routeInfo = ROUTE_SEO[pathname];

    if (!routeInfo) {
      if (pathname.startsWith('/projects/')) {
        routeInfo = {
          titleVi: "Chi Tiết Dự Án & Hồ Sơ Kỹ Thuật | Lê Trí Trung",
          titleEn: "Project Technical Deep-Dive | Le Tri Trung",
          descVi: "Hồ sơ kiến trúc chi tiết, sơ đồ hệ thống, công nghệ sử dụng và kết quả thực tế của dự án.",
          descEn: "Detailed technical blueprint, architecture specs, and production results of the project.",
          keywords: "dự án kỹ thuật, chi tiết mã nguồn, production showcase"
        };
      } else if (pathname.startsWith('/blog/')) {
        routeInfo = {
          titleVi: "Bài Viết Kỹ Thuật & Kiến Trúc | Lê Trí Trung Blog",
          titleEn: "Technical Article & Architecture | Le Tri Trung Blog",
          descVi: "Phân tích kỹ thuật chi tiết, bài học thực chiến và giải pháp tối ưu hệ thống phần mềm.",
          descEn: "Detailed architectural analysis, lessons learned, and system optimization techniques.",
          keywords: "bài viết kỹ thuật, software architecture, technical deep-dive"
        };
      } else {
        routeInfo = {
          titleVi: "Lê Trí Trung — IT Business Analyst & Product Team Lead",
          titleEn: "Le Tri Trung — IT Business Analyst & Product Team Lead",
          descVi: "Portfolio của Lê Trí Trung — IT Business Analyst & Trưởng nhóm Sản phẩm tại SynapForge Solutions (TP.HCM & Đà Nẵng).",
          descEn: "Portfolio of Le Tri Trung — IT Business Analyst & Product Team Lead at SynapForge Solutions (HCMC & Da Nang).",
          keywords: "Lê Trí Trung, IT Business Analyst, Product Analyst"
        };
      }
    }

    // 2. Set document.title
    const pageTitle = isEn ? routeInfo.titleEn : routeInfo.titleVi;
    document.title = pageTitle;

    // 3. Helper to update or create meta tags
    const updateMetaTag = (attrName, attrValue, content) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const pageDesc = isEn ? routeInfo.descEn : routeInfo.descVi;
    updateMetaTag('name', 'description', pageDesc);
    updateMetaTag('name', 'keywords', routeInfo.keywords || "Lê Trí Trung, IT Business Analyst, Product Analyst, SRS, BPMN");
    updateMetaTag('property', 'og:title', pageTitle);
    updateMetaTag('property', 'og:description', pageDesc);
    updateMetaTag('property', 'twitter:title', pageTitle);
    updateMetaTag('property', 'twitter:description', pageDesc);

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.origin + pathname);

    // Update html lang attribute
    document.documentElement.lang = isEn ? 'en' : 'vi';

  }, [pathname, isEn]);

  // Scroll position handling
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      // Delay slightly for React render tree
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          if (window.__lenis) {
            window.__lenis.scrollTo(element, { offset: -140 });
          } else {
            const top = element.getBoundingClientRect().top + window.pageYOffset - 140;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }
      }, 100);
    } else {
      // Scroll to top of the page on route change without hash
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant",
        });
      }
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;