import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const SITE_URL = 'https://www.letritrung.id.vn';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export const ROUTE_META = {
  '/': {
    pageType: 'ProfilePage',
    titleVi: 'Lê Trí Trung (Le Tri Trung) — IT Business Analyst & Product Team Lead | Portfolio',
    titleEn: 'Le Tri Trung (Lê Trí Trung) — IT Business Analyst & Product Team Lead | Portfolio',
    descVi:
      'Trang Portfolio chính thức của Lê Trí Trung (IT Business Analyst & Trưởng nhóm Sản phẩm tại SynapForge Solutions). Chuyên khảo sát nghiệp vụ, mô hình hóa BPMN 2.0 & 460+ sơ đồ Visual Paradigm, đặc tả 374 Atomic FRs SRS, SQL/ERD 97 bảng & 8.872 ca kiểm thử UAT (Biensovip.com, BrandHub, The MC Hub, Job Finder).',
    descEn:
      'Official Business Analyst Portfolio of Le Tri Trung (Lê Trí Trung) — IT Business Analyst & Product Team Lead at SynapForge Solutions. Specialized in stakeholder elicitation, BPMN 2.0 & 460+ Visual Paradigm diagrams, 374 Atomic FRs SRS, 97-table SQL/ERD, and 8,872 UAT test cases.',
    keywords:
      'Lê Trí Trung, Le Tri Trung, Lê Trí Trung Business Analyst, Lê Trí Trung IT BA, Lê Trí Trung portfolio, Lê Trí Trung FPT, Lê Trí Trung SynapForge, Karl Wiegers SRS, BPMN 2.0, Biensovip, BrandHub, The MC Hub, trung2605, trungle2605',
    breadcrumbVi: 'Trang Chủ — Lê Trí Trung (IT Business Analyst)',
    breadcrumbEn: 'Home — Le Tri Trung (IT Business Analyst)',
  },
  '/about': {
    pageType: 'ProfilePage',
    titleVi: 'Giới Thiệu Lê Trí Trung — IT Business Analyst & Product Team Lead (ĐH FPT GPA 3.4/4.0)',
    titleEn: 'About Le Tri Trung (Lê Trí Trung) — IT Business Analyst & Product Team Lead (FPTU GPA 3.4/4.0)',
    descVi:
      'Hồ sơ xác thực về Lê Trí Trung (sinh ngày 26/05/2005): IT Business Analyst & Trưởng nhóm Sản phẩm tại SynapForge Solutions, đã tốt nghiệp Cử nhân Kỹ thuật Phần mềm ĐH FPT (12/2026, GPA 3.4/4.0), sẵn sàng full-time tại TP.HCM, cựu học sinh THPT Phan Châu Trinh (GPA 9.2/10.0), Thực tập sinh FPT Software, Quán quân Hackathon tại SIT Singapore 2026, IELTS 6.0.',
    descEn:
      'Verified profile of Le Tri Trung (born May 26, 2005): IT Business Analyst & Product Team Lead at SynapForge Solutions, FPT University B.S. Software Engineering Graduate (12/2026, GPA 3.4/4.0), available full-time in HCMC, Phan Chau Trinh High School (GPA 9.2/10.0), FPT Software alumnus, SIT Singapore Hackathon Winner 2026, IELTS 6.0.',
    keywords:
      'Lê Trí Trung là ai, tiểu sử Lê Trí Trung, Lê Trí Trung Business Analyst, Lê Trí Trung Đại học FPT, Lê Trí Trung Phan Châu Trinh, Lê Trí Trung FPT Software, Le Tri Trung IT BA',
    breadcrumbVi: 'Giới Thiệu Lê Trí Trung',
    breadcrumbEn: 'About Le Tri Trung',
  },
  '/projects': {
    pageType: 'CollectionPage',
    titleVi: '5 Case Study Nghiệp Vụ BA Chủ Lực — Biensovip, BrandHub, The MC Hub, Job Finder | Lê Trí Trung',
    titleEn: '5 Flagship Business Analyst Case Studies — Biensovip, BrandHub, The MC Hub, Job Finder | Le Tri Trung',
    descVi:
      '5 Case Study phân tích nghiệp vụ BA chủ lực của Lê Trí Trung: Biensovip.com (61 FRs, 86 VP UML, 2.980 TCs), BrandHub (141 FRs, 150+ UML, 2.512 TCs), The MC Hub (116 FRs, 143 UML, 2.088 TCs), Job Finder (56 FRs, 81 UML, 42 PG tables, 1.292 TCs) & ThreadLearn (ICTA 2026).',
    descEn:
      '5 flagship Business Analyst case studies by Le Tri Trung: Biensovip.com (61 FRs, 86 VP UML, 2,980 TCs), BrandHub (141 FRs, 150+ UML, 2,512 TCs), The MC Hub (116 FRs, 143 UML, 2,088 TCs), Job Finder (56 FRs, 81 UML, 42 PG tables, 1,292 TCs), and ThreadLearn (ICTA 2026).',
    keywords:
      'Case Study Business Analyst, dự án Lê Trí Trung, SRS mẫu, BPMN 2.0, Lê Trí Trung Biensovip, Lê Trí Trung BrandHub, Lê Trí Trung The MC Hub, Le Tri Trung BA projects',
    breadcrumbVi: '5 Case Study Nghiệp Vụ BA Chủ Lực',
    breadcrumbEn: '5 Flagship BA Case Studies',
  },
  '/dich-vu': {
    pageType: 'WebPage',
    titleVi: 'Lê Trí Trung & SynapForge Solutions — Dịch Vụ Thiết Kế Website, SaaS & Technical BA',
    titleEn: 'Le Tri Trung & SynapForge Solutions — Turnkey Web, SaaS & Technical BA Services',
    descVi:
      'Nhóm 6 kỹ sư SynapForge Solutions do Lê Trí Trung điều phối trực tiếp: Thiết kế Website thương mại, sàn đấu giá real-time, đối soát VietQR <0.5s 0đ phí, AI Agent CSKH 24/7 và đặc tả nghiệp vụ BA/SRS chuẩn Karl Wiegers.',
    descEn:
      '6-member engineering team at SynapForge Solutions led by Le Tri Trung: Turnkey commercial websites, real-time marketplaces, <0.5s zero-fee VietQR webhooks, 24/7 AI Agents, and Karl Wiegers BA/SRS consulting.',
    keywords:
      'SynapForge Solutions, Lê Trí Trung làm web, thiết kế website Đà Nẵng Lê Trí Trung, dịch vụ Technical BA SRS Lê Trí Trung, tích hợp VietQR tự động, thuê đội kỹ sư phần mềm Đà Nẵng',
    breadcrumbVi: 'Dịch Vụ & Báo Giá SynapForge',
    breadcrumbEn: 'Services & Pricing',
  },
  '/achievements': {
    pageType: 'CollectionPage',
    titleVi: 'Thành Tích Lê Trí Trung — Quán Quân SIT Singapore 2026, ICTA 2026 & 12 Chứng Chỉ BA/PM/Dữ Liệu',
    titleEn: 'Achievements of Le Tri Trung — SIT Singapore Hackathon Winner, ICTA 2026 & 12 Verified Credentials',
    descVi:
      'Hồ sơ học vấn và giải thưởng xác thực của Lê Trí Trung: Đại học FPT (Đã tốt nghiệp 12/2026, GPA 3.4/4.0), Du học chuyển tiếp TAR UMT Malaysia, Quán quân Hackathon CV 2026 (SIT Singapore), Đồng tác giả ICTA 2026, IELTS 6.0 và 12 chứng chỉ BA, PM & Dữ liệu xác thực.',
    descEn:
      'Verified academic honors and credentials of Le Tri Trung: FPT University Graduate (12/2026, GPA 3.4/4.0), TAR UMT Malaysia exchange, SIT Singapore Hackathon CV 2026 Winner, ICTA 2026 Co-Author, IELTS 6.0, and 12 curated BA, PM & Data credentials.',
    keywords:
      'thành tích Lê Trí Trung, giải thưởng Lê Trí Trung, Lê Trí Trung Hackathon Computer Vision 2026, Lê Trí Trung SIT Singapore, Lê Trí Trung ICTA 2026, chứng chỉ Lê Trí Trung, Lê Trí Trung IELTS 6.0',
    breadcrumbVi: 'Thành Tích & Chứng Chỉ',
    breadcrumbEn: 'Achievements & Credentials',
  },
  '/blog': {
    pageType: 'CollectionPage',
    titleVi: 'Blog Kỹ Thuật Lê Trí Trung — Clean Architecture, Technical BA (Karl Wiegers SRS) & AI',
    titleEn: 'Engineering Blog by Le Tri Trung — Clean Architecture, Technical BA (SRS) & AI',
    descVi:
      '8 bài viết phân tích thực chiến đúc kết từ dự án thật của Lê Trí Trung: Chuẩn hóa 374 Atomic FRs theo Karl Wiegers, tối ưu PostgreSQL GIN Index dưới 8ms trên Biensovip.com, RabbitMQ DLQ trên BrandHub và QLoRA LLM (ICTA 2026).',
    descEn:
      '8 technical & BA case studies authored by Le Tri Trung: Standardizing 374 Atomic FRs per Karl Wiegers, sub-8ms PostgreSQL GIN indexing on Biensovip.com, RabbitMQ DLQ resilience on BrandHub, and QLoRA LLM fine-tuning.',
    keywords:
      'blog Lê Trí Trung, bài viết kỹ thuật Lê Trí Trung, Karl Wiegers SRS Lê Trí Trung, Clean Architecture .NET 8 Lê Trí Trung, Biensovip PostgreSQL GIN, BrandHub RabbitMQ DLQ',
    breadcrumbVi: 'Blog Kỹ Thuật',
    breadcrumbEn: 'Engineering Blog',
  },
  '/resume': {
    pageType: 'ProfilePage',
    titleVi: 'CV IT Business Analyst Lê Trí Trung (PDF Anh/Việt) & Kho Hồ Sơ SRS / BPMN / UAT',
    titleEn: 'IT Business Analyst Resume / CV of Le Tri Trung (EN/VI PDF) & SRS / BPMN Vault',
    descVi:
      'Xem trực tuyến và tải xuống bản PDF CV IT Business Analyst (Tiếng Việt & Tiếng Anh) chính thức của Lê Trí Trung kèm kho Google Drive mẫu SRS (374 FRs), 460+ sơ đồ VP UML/BPMN, ERD và 8.872 ca UAT.',
    descEn:
      'View and download the official English and Vietnamese IT Business Analyst PDF CVs of Le Tri Trung with public Google Drive SRS (374 FRs), 460+ VP UML/BPMN, ERD, and 8,872 UAT samples.',
    keywords:
      'CV IT Business Analyst, CV Lê Trí Trung, resume Lê Trí Trung, tải CV Business Analyst PDF, mẫu tài liệu SRS BPMN UAT, Le Tri Trung BA CV',
    breadcrumbVi: 'CV IT BA & Kho SRS',
    breadcrumbEn: 'IT BA CV & SRS Vault',
  },
  '/contact': {
    pageType: 'ContactPage',
    titleVi: 'Liên Hệ Tuyển Dụng IT Business Analyst — Lê Trí Trung (TP.HCM & Đà Nẵng)',
    titleEn: 'Contact Le Tri Trung — IT Business Analyst Interviews & Product Collaboration',
    descVi:
      'Liên hệ trực tiếp Lê Trí Trung qua Hotline/Zalo (+84) 912 158 715 hoặc Email letritrung2605@gmail.com tại TP. Hồ Chí Minh & Đà Nẵng cho cơ hội tuyển dụng IT Business Analyst / Product Analyst hoặc hợp tác dự án.',
    descEn:
      'Connect directly with Le Tri Trung via Hotline/Zalo (+84) 912 158 715 or Email letritrung2605@gmail.com in Ho Chi Minh City & Da Nang for IT Business Analyst / Product Analyst interviews or product collaboration.',
    keywords:
      'liên hệ Lê Trí Trung, tuyển dụng IT Business Analyst, số điện thoại Lê Trí Trung, email Lê Trí Trung, Zalo Lê Trí Trung, contact Le Tri Trung',
    breadcrumbVi: 'Liên Hệ Lê Trí Trung',
    breadcrumbEn: 'Contact Le Tri Trung',
  },
};

const setOrCreateMeta = (selector, attrName, attrValue, content) => {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setOrCreateLink = (rel, href, extraAttrs = {}) => {
  const selector = extraAttrs.hreflang
    ? `link[rel="${rel}"][hreflang="${extraAttrs.hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    Object.entries(extraAttrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const SeoHeadManager = () => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const isEn = (i18n.language || 'vi').startsWith('en');

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;

    // Update html lang attribute for accessibility & search engines
    document.documentElement.lang = isEn ? 'en' : 'vi';

    // Always keep canonical & hreflang tags synced with current route on https://www.letritrung.id.vn
    setOrCreateLink('canonical', canonicalUrl);
    setOrCreateLink('alternate', canonicalUrl, { hreflang: 'vi-VN' });
    setOrCreateLink('alternate', canonicalUrl, { hreflang: 'en-US' });
    setOrCreateLink('alternate', canonicalUrl, { hreflang: 'x-default' });
    setOrCreateMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setOrCreateMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);

    const ogType = cleanPath.startsWith('/blog/')
      ? 'article'
      : cleanPath === '/' || cleanPath === '/about' || cleanPath === '/resume'
      ? 'profile'
      : 'website';
    setOrCreateMeta('meta[property="og:type"]', 'property', 'og:type', ogType);

    // Dynamic routes (/projects/:id and /blog/:slug) manage their own specific title/desc/schema
    const routeConfig = ROUTE_META[cleanPath];
    if (!routeConfig) return;

    const title = isEn ? routeConfig.titleEn : routeConfig.titleVi;
    const desc = isEn ? routeConfig.descEn : routeConfig.descVi;

    document.title = title;
    setOrCreateMeta('meta[name="title"]', 'name', 'title', title);
    setOrCreateMeta('meta[name="description"]', 'name', 'description', desc);
    setOrCreateMeta('meta[name="keywords"]', 'name', 'keywords', routeConfig.keywords);
    setOrCreateMeta('meta[name="author"]', 'name', 'author', 'Lê Trí Trung');
    setOrCreateMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setOrCreateMeta('meta[property="og:description"]', 'property', 'og:description', desc);
    setOrCreateMeta('meta[property="og:image"]', 'property', 'og:image', DEFAULT_IMAGE);
    setOrCreateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setOrCreateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc);
    setOrCreateMeta('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_IMAGE);

    // Inject route-level WebPage/ProfilePage/CollectionPage + BreadcrumbList JSON-LD
    const routeGraphJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': routeConfig.pageType || 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description: desc,
          inLanguage: isEn ? 'en-US' : 'vi-VN',
          isPartOf: {
            '@id': `${SITE_URL}/#website`,
          },
          about: {
            '@id': `${SITE_URL}/#person`,
          },
          mainEntity: {
            '@id': `${SITE_URL}/#person`,
          },
          author: {
            '@id': `${SITE_URL}/#person`,
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement:
            cleanPath === '/'
              ? [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: isEn ? 'Le Tri Trung — Home' : 'Lê Trí Trung — Trang Chủ',
                    item: `${SITE_URL}/`,
                  },
                ]
              : [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: isEn ? 'Le Tri Trung — Home' : 'Lê Trí Trung — Trang Chủ',
                    item: `${SITE_URL}/`,
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: isEn ? routeConfig.breadcrumbEn : routeConfig.breadcrumbVi,
                    item: canonicalUrl,
                  },
                ],
        },
      ],
    };

    let script = document.getElementById('route-seo-jsonld');
    if (!script) {
      script = document.createElement('script');
      script.id = 'route-seo-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(routeGraphJsonLd);
  }, [pathname, isEn]);

  return null;
};

export default SeoHeadManager;
