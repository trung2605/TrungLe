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
    descVi: "Portfolio chính thức của Lê Trí Trung (IT Business Analyst & Product Team Lead tại SynapForge Solutions). Chuyên khảo sát nghiệp vụ, mô hình hóa BPMN 2.0 & 460+ sơ đồ Visual Paradigm, đặc tả 374 Atomic FRs SRS, SQL/ERD 97 bảng và 8.872 ca UAT.",
    descEn: "Official Business Analyst portfolio of Le Tri Trung — IT Business Analyst & Product Team Lead at SynapForge Solutions. Specialized in requirements elicitation, BPMN 2.0 & 460+ Visual Paradigm diagrams, 374 Atomic FRs SRS, 97-table SQL/ERD, and 8,872 UAT test cases.",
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
    titleVi: "5 Case Study Nghiệp Vụ BA Chủ Lực | Lê Trí Trung",
    titleEn: "5 Flagship Business Analysis Case Studies | Le Tri Trung",
    descVi: "Danh mục 5 Case Study phân tích nghiệp vụ BA chủ lực (374 Atomic FRs SRS, 460+ sơ đồ Visual Paradigm, SQL ERD & 8.872 Test Cases): Biensovip.com, BrandHub, The MC Hub, Job Finder & ThreadLearn ICTA 2026.",
    descEn: "5 flagship Business Analyst case studies (374 Atomic FRs SRS, 460+ Visual Paradigm diagrams, SQL ERD & 8,872 test cases): Biensovip.com, BrandHub, The MC Hub, Job Finder & ThreadLearn ICTA 2026.",
    keywords: "BA Case Study, SRS mẫu, BPMN 2.0, Biensovip, BrandHub, The MC Hub, Job Finder, IT Business Analyst"
  },
  "/projects/26": {
    titleVi: "Biensovip.com — Case Study IT BA: 61 FRs, 57 UCs, 86 VP UML & 2.980 TCs | Lê Trí Trung",
    titleEn: "Biensovip.com — IT BA Case Study: 61 FRs, 57 UCs, 86 VP UML & 2,980 TCs | Le Tri Trung",
    descVi: "Hồ sơ nghiệp vụ BA sàn Biensovip.com: 61 Atomic FRs, 57 Use Cases, 51 Business Rules, 86 sơ đồ Visual Paradigm, 61 bảng PostgreSQL (<8ms), đối soát VietQR <0.5s & 2.980 Test Cases (100% Pass).",
    descEn: "IT Business Analyst case study of Biensovip.com: 61 Atomic FRs, 57 Use Cases, 51 Business Rules, 86 Visual Paradigm UMLs, 61 PostgreSQL tables, zero-fee VietQR & 2,980 verified TCs.",
    keywords: "Biensovip BA case study, 61 Atomic FRs, 57 Use Cases, 4-state FSM, PostgreSQL ERD, VietQR webhook"
  },
  "/projects/14": {
    titleVi: "BrandHub — Case Study IT BA: 141 Atomic FRs, 150+ VP UML & 2.512 TCs | Lê Trí Trung",
    titleEn: "BrandHub — IT BA Case Study: 141 Atomic FRs, 150+ VP UML & 2,512 TCs | Le Tri Trung",
    descVi: "Hồ sơ phân tích nghiệp vụ BrandHub: 141 Atomic FRs, 141 Use Cases (UC-001–UC-141), 65 BRs, Dual-DB (97 PG + 52 Mongo), 79 màn hình di động & 2.512 ca UAT (100% Vòng 3).",
    descEn: "IT Business Analyst case study of BrandHub: 141 Atomic FRs, 141 Use Cases, 65 BRs, Dual-DB (97 PG + 52 Mongo), 79 mobile screens, and 2,512 UAT TCs (100% Round 3 Pass).",
    keywords: "BrandHub BA case study, 141 Atomic FRs, BPMN 2.0, UAT RTM, Omnichannel SaaS"
  },
  "/about": {
    titleVi: "Giới Thiệu Lê Trí Trung — IT Business Analyst & Product Team Lead",
    titleEn: "About Le Tri Trung — IT Business Analyst & Product Team Lead",
    descVi: "Hồ sơ năng lực Lê Trí Trung — IT Business Analyst & Trưởng nhóm Sản phẩm tại SynapForge Solutions. Đã tốt nghiệp Kỹ thuật Phần mềm ĐH FPT (12/2026, GPA 3.4/4.0), sẵn sàng full-time tại TP.HCM, cựu thực tập sinh FPT Software, Quán quân SIT Singapore 2026.",
    descEn: "Background of Le Tri Trung — IT Business Analyst & Product Team Lead at SynapForge Solutions. B.S. Software Engineering Graduate from FPT University (12/2026, GPA 3.4/4.0), available full-time in HCMC, FPT Software OJT alumnus, SIT Singapore Hackathon Champion 2026.",
    keywords: "Lê Trí Trung Business Analyst, IT BA TP.HCM, IT BA Đà Nẵng, Đại học FPT GPA 3.4, SIT Singapore Hackathon"
  },
  "/achievements": {
    titleVi: "Học Vấn, Giải Thưởng Quốc Tế & Chứng Chỉ | Lê Trí Trung (IT BA)",
    titleEn: "Education, International Honors & Certifications | Le Tri Trung (IT BA)",
    descVi: "Tổng hợp học vấn Đại học FPT (Đã tốt nghiệp 12/2026, GPA 3.4/4.0), Quán quân Hackathon tại SIT Singapore 2026, Đồng tác giả bài báo quốc tế ICTA 2026, IELTS 6.0 và 12 chứng chỉ chuyên môn.",
    descEn: "Academic and honor dossier: FPT University Graduate (12/2026, GPA 3.4/4.0), SIT Singapore Hackathon Winner 2026, ICTA 2026 Co-Author, IELTS 6.0, and 12 professional certifications.",
    keywords: "học vấn Lê Trí Trung, SIT Singapore Hackathon, ICTA 2026, IELTS 6.0, Đại học FPT"
  },
  "/blog": {
    titleVi: "Góc Nhìn Nghiệp Vụ BA, Dữ Liệu & Hệ Thống | Lê Trí Trung",
    titleEn: "Business Analysis, Data & System Notes | Le Tri Trung",
    descVi: "8 bài viết phân tích thực tế về đặc tả SRS (374 Atomic FRs), máy trạng thái giao dịch, đối soát thanh toán VietQR, thiết kế dữ liệu PostgreSQL và điều phối 8.872 ca UAT.",
    descEn: "8 practical notes on SRS documentation (374 Atomic FRs), transaction state machines, VietQR reconciliation workflows, PostgreSQL modeling, and 8,872 UAT governance.",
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
    descVi: "Xem và tải CV IT Business Analyst (Tiếng Việt & Tiếng Anh) cùng kho Google Drive mẫu tài liệu thực tế: 374 Atomic FRs SRS, 460+ sơ đồ VP UML/BPMN, ERD và 8.872 ca kiểm thử UAT.",
    descEn: "View and download Le Tri Trung's IT Business Analyst CV (EN/VI) and public Google Drive portfolio of SRS (374 FRs), 460+ VP UML/BPMN, ERD, and 8,872 UAT deliverables.",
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