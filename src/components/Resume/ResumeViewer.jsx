import { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaDownload, FaSpinner, FaFolderOpen, FaExternalLinkAlt, FaFilePdf, FaSearchPlus, FaTimes, FaLayerGroup } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { personalInfo } from '../../data';

pdfjs.GlobalWorkerOptions.workerSrc = `${process.env.PUBLIC_URL || ''}/pdf.worker.min.js`;

const CV_VERSIONS = [
    {
        id: 'product_en',
        shortLabel: 'Product EN',
        file: '/CV_LeTriTrung_Product_APM_EN.pdf',
        downloadName: 'CV_LeTriTrung_Product_APM_EN.pdf',
        badgeVi: 'ATS 1 CỘT • PRODUCT / APM (EN)',
        badgeEn: '1-COLUMN ATS • PRODUCT / APM (EN)',
        titleVi: 'Associate Product Manager / Product Analyst (English)',
        titleEn: 'Associate Product Manager / Product Analyst (English)',
        descVi: 'Chuẩn ATS quốc tế (không ảnh): Tập trung User Discovery, MoSCoW, chốt phạm vi MVP 30 ngày, Figma flow, SQL và vận hành Agile/Scrum.',
        descEn: 'International ATS format (no photo): Focused on User Discovery, MoSCoW prioritization, 30-day MVP scoping, Figma flows, SQL, and Agile delivery.',
        accent: '#F5C242',
    },
    {
        id: 'product_vi',
        shortLabel: 'Product VI',
        file: '/CV_LeTriTrung_Product_APM_VI.pdf',
        downloadName: 'CV_LeTriTrung_Product_APM_VI.pdf',
        badgeVi: 'ATS 1 CỘT • PRODUCT / APM (VI)',
        badgeEn: '1-COLUMN ATS • PRODUCT / APM (VI)',
        titleVi: 'Phân Tích & Quản Trị Sản Phẩm — Product / APM (Tiếng Việt)',
        titleEn: 'Product Analyst / Associate Product Manager (Vietnamese)',
        descVi: 'Bản Tiếng Việt có ảnh gọn: Nhấn mạnh bài toán sản phẩm E-Commerce & B2B SaaS, tối ưu điểm nghẽn quy trình và nghiệm thu ra mắt.',
        descEn: 'Vietnamese edition with compact photo: Highlights E-Commerce & B2B SaaS product scoping, workflow optimization, and launch execution.',
        accent: '#FDE68A',
    },
    {
        id: 'ba_en',
        shortLabel: 'IT BA EN',
        file: '/CV_LeTriTrung_IT_BA_EN.pdf',
        downloadName: 'CV_LeTriTrung_IT_BA_EN.pdf',
        badgeVi: 'ATS 1 CỘT • IT BUSINESS ANALYST (EN)',
        badgeEn: '1-COLUMN ATS • IT BUSINESS ANALYST (EN)',
        titleVi: 'IT Business Analyst — Software & Systems (English)',
        titleEn: 'IT Business Analyst — Software & Systems (English)',
        descVi: 'Chuẩn ATS quốc tế: As-Is/To-Be, BPMN 2.0, UML, đặc tả SRS/BRD, ma trận RTM, đối chiếu SQL PostgreSQL, kiểm tra REST API và UAT.',
        descEn: 'International ATS format: As-Is/To-Be mapping, BPMN 2.0, UML, SRS/BRD authoring, RTM, PostgreSQL reconciliation, REST API specs, and UAT.',
        accent: '#B8E8D0',
    },
    {
        id: 'ba_vi',
        shortLabel: 'IT BA VI',
        file: '/CV_LeTriTrung_IT_BA_VI.pdf',
        downloadName: 'CV_LeTriTrung_IT_BA_VI.pdf',
        badgeVi: 'ATS 1 CỘT • IT BUSINESS ANALYST (VI)',
        badgeEn: '1-COLUMN ATS • IT BUSINESS ANALYST (VI)',
        titleVi: 'Chuyên Viên Phân Tích Nghiệp Vụ CNTT — IT BA (Tiếng Việt)',
        titleEn: 'IT Business Analyst — Software & Systems (Vietnamese)',
        descVi: 'Bản Tiếng Việt cho doanh nghiệp & ngân hàng/ERP: Phân tích quy trình nghiệp vụ, luồng VietQR webhook, SQL và đào tạo vận hành SOP.',
        descEn: 'Vietnamese edition for enterprises & fintech/ERP: Requirements engineering, VietQR webhook specs, SQL verification, and SOP training.',
        accent: '#BAE6FD',
    },
];

const BA_PRODUCT_SAMPLES = [
    {
        id: 'sample-biensovip',
        image: '/docs/images/biensovip_marketplace.png',
        tag: 'E-COMMERCE · MVP & VIETQR',
        titleVi: 'Biensovip.com — Vòng đời đơn 4 trạng thái & Tìm kiếm 1,1M+ bản ghi',
        titleEn: 'Biensovip.com — 4-State Order Lifecycle & 1.1M+ Record Search',
        summaryVi: 'Vấn đề: Chủ shop quản lý sổ tay & check chuyển khoản thủ công. Giải pháp: Chốt phạm vi MVP 30 ngày bằng MoSCoW, đặc tả webhook VietQR tự động đối soát.',
        summaryEn: 'Problem: Manual ledger tracking & bank-transfer checks. Outcome: Scoped a 30-day commercial MVP via MoSCoW with automated VietQR reconciliation.',
        liveUrl: 'https://biensovip.com',
    },
    {
        id: 'sample-brandhub-gantt',
        image: '/docs/images/brandhub_campaign_gantt.png',
        tag: 'B2B SAAS · BPMN 2.0 & RBAC',
        titleVi: 'BrandHub — Luồng duyệt chiến dịch 3 bước & Tiến độ Gantt',
        titleEn: 'BrandHub — 3-Step RBAC Approval Flow & Campaign Gantt',
        summaryVi: 'Vấn đề: Agency bị trôi phản hồi duyệt bài qua Zalo & mất phiên bản file. Giải pháp: Phỏng vấn ngữ cảnh, vẽ BPMN 2.0 phân quyền 3 bước giải quyết 6 điểm nghẽn.',
        summaryEn: 'Problem: Lost client approvals across chat & file versions. Outcome: Contextual inquiry + 3-step RBAC BPMN workflow resolving 6 agency bottlenecks.',
        liveUrl: 'https://brandhub.id.vn',
    },
    {
        id: 'sample-brandhub-studio',
        image: '/docs/images/brandhub_ai_studio.png',
        tag: 'PRODUCT UX · FIGMA & SPEC',
        titleVi: 'BrandHub — AI Content Studio & Quy tắc kiểm tra dữ liệu',
        titleEn: 'BrandHub — AI Content Studio UX & Field Validation Specs',
        summaryVi: 'Vấn đề: Nhân sự nội dung thao tác rời rạc giữa nhiều công cụ. Giải pháp: Thiết kế wireframe web/mobile trên Figma kèm Acceptance Criteria rõ ràng cho từng sprint 2 tuần.',
        summaryEn: 'Problem: Fragmented content creation workflow. Outcome: Designed unified Figma flows with clear Acceptance Criteria delivered in 2-week Jira sprints.',
        liveUrl: 'https://brandhub.id.vn',
    },
];

const BA_PORTFOLIO_DRIVES = [
    {
        id: 'biensovip-ba',
        labelVi: 'Hồ sơ BA Biensovip.com (Khảo sát, FSM 4-tab, MVP Roadmap)',
        labelEn: 'Biensovip.com BA Dossier (Elicitation, 4-tab FSM, MVP Roadmap)',
        url: 'https://drive.google.com/drive/u/0/folders/1Co2k-tGTlGEEEJ1jY04arhtNMuqyW4gu',
        tag: 'BA DRIVE #01',
    },
    {
        id: 'brandhub-ba',
        labelVi: 'Hồ sơ BA BrandHub (141 Atomic FRs, SRS Report 1–7, Visual Paradigm)',
        labelEn: 'BrandHub BA Dossier (141 Atomic FRs, SRS Report 1–7, Visual Paradigm)',
        url: 'https://drive.google.com/drive/folders/1CjfeDVfT30N12sL61ZIaIECzalY8bJIY?usp=sharing',
        tag: 'BA DRIVE #02',
    },
];

const ResumeViewer = () => {
    const { t, i18n } = useTranslation();
    const isEn = i18n.language === 'en';
    const [activeCvId, setActiveCvId] = useState(isEn ? 'ba_en' : 'ba_vi');
    const [previewSample, setPreviewSample] = useState(null);
    const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);
    const [pageWidth, setPageWidth] = useState(() => Math.min(1040, Math.max(280, (typeof window !== 'undefined' ? window.innerWidth : 960) - 96)));
    const [failed, setFailed] = useState(false);

    const activeCv = CV_VERSIONS.find(v => v.id === activeCvId) || CV_VERSIONS[0];

    useEffect(() => {
        const handleResize = () => {
            setPageWidth(Math.min(1040, Math.max(280, window.innerWidth - 96)));
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleSelectVersion = (id) => {
        setActiveCvId(id);
        setPageNumber(1);
        setFailed(false);
    };

    return (
        <div style={{ paddingTop: '32px', paddingBottom: '96px' }}>
            {/* Version Switcher Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '16px',
                marginBottom: '24px',
            }}>
                {CV_VERSIONS.map((ver) => {
                    const isSelected = ver.id === activeCvId;
                    return (
                        <button
                            key={ver.id}
                            type="button"
                            onClick={() => handleSelectVersion(ver.id)}
                            style={{
                                textAlign: 'left',
                                padding: '18px 20px',
                                borderRadius: '8px',
                                backgroundColor: isSelected ? '#18181B' : 'var(--color-surface)',
                                color: isSelected ? '#FFFFFF' : 'var(--color-ink)',
                                border: '2px solid #18181B',
                                boxShadow: isSelected ? `5px 5px 0px ${ver.accent}` : '3px 3px 0px #18181B',
                                cursor: 'pointer',
                                transition: 'all 0.15s ease',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                                <span style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '3px 10px',
                                    borderRadius: '4px',
                                    backgroundColor: ver.accent,
                                    color: '#18181B',
                                    border: '1.5px solid #18181B',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '10.5px',
                                    fontWeight: 700,
                                    letterSpacing: '0.4px',
                                }}>
                                    <FaFilePdf size={11} />
                                    {isEn ? ver.badgeEn : ver.badgeVi}
                                </span>
                                {isSelected && (
                                    <span style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        color: ver.accent,
                                    }}>
                                        ● ACTIVE
                                    </span>
                                )}
                            </div>
                            <div style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: '16px',
                                fontWeight: 700,
                                color: isSelected ? '#FFFFFF' : 'var(--color-ink)',
                            }}>
                                {isEn ? ver.titleEn : ver.titleVi}
                            </div>
                            <div style={{
                                fontSize: '13px',
                                lineHeight: 1.5,
                                color: isSelected ? '#D4D4D8' : 'var(--color-ink-soft)',
                            }}>
                                {isEn ? ver.descEn : ver.descVi}
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* 15-Second Visual BA & Product Samples */}
            <div style={{
                padding: '20px',
                borderRadius: '8px',
                backgroundColor: '#FFFFFF',
                border: '2px solid #18181B',
                boxShadow: '4px 4px 0px #18181B',
                marginBottom: '20px',
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginBottom: '14px',
                }}>
                    <div style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: '#18181B',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                    }}>
                        <FaLayerGroup style={{ color: '#D97706' }} />
                        {isEn ? '15-Second Preview: Live Product & BA Deliverables (Click to Zoom)' : 'Xem Nhanh Trong 15 Giây: Sản Phẩm & Tài Liệu BA/Product Thực Tế (Bấm Để Phóng To)'}
                    </div>
                </div>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '14px',
                }}>
                    {BA_PRODUCT_SAMPLES.map((sample) => (
                        <div
                            key={sample.id}
                            style={{
                                border: '1.5px solid #18181B',
                                borderRadius: '6px',
                                backgroundColor: '#FAF8F3',
                                overflow: 'hidden',
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            <button
                                type="button"
                                onClick={() => setPreviewSample(sample)}
                                style={{
                                    position: 'relative',
                                    padding: 0,
                                    border: 'none',
                                    borderBottom: '1.5px solid #18181B',
                                    backgroundColor: '#18181B',
                                    cursor: 'pointer',
                                    aspectRatio: '16 / 9',
                                    overflow: 'hidden',
                                    width: '100%',
                                }}
                                aria-label={isEn ? sample.titleEn : sample.titleVi}
                            >
                                <img
                                    src={sample.image}
                                    alt={isEn ? sample.titleEn : sample.titleVi}
                                    loading="lazy"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                />
                                <span style={{
                                    position: 'absolute',
                                    right: '8px',
                                    bottom: '8px',
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    backgroundColor: 'rgba(24, 24, 27, 0.85)',
                                    color: '#FFFFFF',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '10px',
                                    fontWeight: 700,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                }}>
                                    <FaSearchPlus size={10} /> {isEn ? 'ZOOM' : 'PHÓNG TO'}
                                </span>
                            </button>
                            <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                                <span style={{
                                    alignSelf: 'flex-start',
                                    padding: '2px 7px',
                                    borderRadius: '3px',
                                    backgroundColor: '#F5C242',
                                    border: '1px solid #18181B',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '9.5px',
                                    fontWeight: 700,
                                    color: '#18181B',
                                }}>
                                    {sample.tag}
                                </span>
                                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '13.5px', fontWeight: 700, color: '#18181B', lineHeight: 1.35 }}>
                                    {isEn ? sample.titleEn : sample.titleVi}
                                </div>
                                <div style={{ fontSize: '12px', lineHeight: 1.48, color: '#3F3F46', flex: 1 }}>
                                    {isEn ? sample.summaryEn : sample.summaryVi}
                                </div>
                                <a
                                    href={sample.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        marginTop: '4px',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '5px',
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        color: '#1D4ED8',
                                        textDecoration: 'none',
                                    }}
                                >
                                    {sample.liveUrl.replace('https://', '')} <FaExternalLinkAlt size={9} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {previewSample && (
                <div
                    role="dialog"
                    aria-modal="true"
                    onClick={() => setPreviewSample(null)}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 9999,
                        backgroundColor: 'rgba(15, 23, 42, 0.85)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '20px',
                    }}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            maxWidth: '1040px',
                            width: '100%',
                            backgroundColor: '#FFFFFF',
                            border: '2px solid #18181B',
                            borderRadius: '8px',
                            boxShadow: '6px 6px 0px #F5C242',
                            overflow: 'hidden',
                        }}
                    >
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '12px 16px',
                            borderBottom: '1.5px solid #18181B',
                            backgroundColor: '#FAF8F3',
                            gap: '12px',
                        }}>
                            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '15px', fontWeight: 700, color: '#18181B' }}>
                                {isEn ? previewSample.titleEn : previewSample.titleVi}
                            </div>
                            <button
                                type="button"
                                onClick={() => setPreviewSample(null)}
                                aria-label="Close preview"
                                style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '6px',
                                    border: '1.5px solid #18181B',
                                    backgroundColor: '#FFFFFF',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <FaTimes size={13} />
                            </button>
                        </div>
                        <div style={{ backgroundColor: '#0F172A', maxHeight: '72vh', overflow: 'auto', textAlign: 'center' }}>
                            <img
                                src={previewSample.image}
                                alt={isEn ? previewSample.titleEn : previewSample.titleVi}
                                style={{ maxWidth: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
                            />
                        </div>
                        <div style={{ padding: '12px 16px', fontSize: '13px', lineHeight: 1.5, color: '#27272A' }}>
                            {isEn ? previewSample.summaryEn : previewSample.summaryVi}
                        </div>
                    </div>
                </div>
            )}

            {/* BA Artifact Google Drive Links */}
            <div style={{
                padding: '16px 20px',
                borderRadius: '8px',
                backgroundColor: '#FAF8F3',
                border: '2px dashed #18181B',
                marginBottom: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
            }}>
                <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#18181B',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                }}>
                    <FaFolderOpen style={{ color: '#D97706' }} />
                    {isEn ? 'Verified Business Analysis & SRS Documentation Repositories (Google Drive)' : 'Kho Tài Liệu Nghiệp Vụ BA & Đặc Tả Hệ Thống Thực Chiến (Google Drive)'}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                    {BA_PORTFOLIO_DRIVES.map((drive) => (
                        <a
                            key={drive.id}
                            href={drive.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px 14px',
                                borderRadius: '6px',
                                backgroundColor: '#FFFFFF',
                                color: '#18181B',
                                border: '1.5px solid #18181B',
                                boxShadow: '2px 2px 0px #18181B',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '13px',
                                fontWeight: 600,
                                textDecoration: 'none',
                            }}
                        >
                            <span style={{
                                padding: '2px 6px',
                                borderRadius: '3px',
                                backgroundColor: '#F5C242',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '10px',
                                fontWeight: 700,
                            }}>
                                {drive.tag}
                            </span>
                            <span>{isEn ? drive.labelEn : drive.labelVi}</span>
                            <FaExternalLinkAlt size={11} />
                        </a>
                    ))}
                </div>
            </div>

            {/* Action Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
                <span className="notebook-boxed-label" style={{ fontSize: '12px' }}>
                    {numPages ? `★ ${t('resume.page')} ${pageNumber} / ${numPages}` : t('resume.loading')}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                    <a
                        href={activeCv.file}
                        download={activeCv.downloadName}
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '10px 20px', borderRadius: '6px',
                            fontFamily: 'var(--font-mono)', fontSize: '12.5px', fontWeight: 700, textTransform: 'uppercase',
                            color: '#18181B', backgroundColor: '#F5C242',
                            border: '2px solid #18181B',
                            boxShadow: '3px 3px 0px #18181B',
                            textDecoration: 'none',
                        }}
                    >
                        <FaDownload size={12} /> {t('resume.download')} ({activeCv.shortLabel})
                    </a>
                </div>
            </div>

            {failed ? (
                <div style={{
                    backgroundColor: 'var(--color-surface)',
                    borderRadius: '8px',
                    border: '2px solid #18181B',
                    boxShadow: '6px 6px 0px #18181B',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                }}>
                    <iframe
                        title={isEn ? activeCv.titleEn : activeCv.titleVi}
                        src={`${activeCv.file}#view=FitH`}
                        style={{
                            width: '100%',
                            height: 'min(85vh, 1120px)',
                            border: '1.5px solid #18181B',
                            borderRadius: '6px',
                            backgroundColor: '#FFFFFF',
                        }}
                    />
                    <div style={{ textAlign: 'right' }}>
                        <a
                            href={activeCv.file || personalInfo.cv}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '12px',
                                fontWeight: 700,
                                color: 'var(--color-ink)',
                                textDecoration: 'underline',
                            }}
                        >
                            {t('resume.openInNewTab')} <FaExternalLinkAlt size={10} />
                        </a>
                    </div>
                </div>
            ) : (
                <motion.div
                    key={activeCv.file}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px',
                        backgroundColor: 'var(--color-surface)', borderRadius: '8px',
                        border: '2px solid #18181B', boxShadow: '6px 6px 0px #18181B',
                        padding: '32px 16px',
                    }}
                >
                    <Document
                        file={activeCv.file}
                        onLoadSuccess={({ numPages: n }) => setNumPages(n)}
                        onLoadError={() => setFailed(true)}
                        loading={<FaSpinner size={24} style={{ animation: 'spin 1s linear infinite' }} aria-label={t('resume.loading')} />}
                    >
                        <Page
                            pageNumber={pageNumber}
                            width={pageWidth}
                            renderAnnotationLayer={false}
                            renderTextLayer={false}
                        />
                    </Document>

                    {numPages > 1 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <button
                                onClick={() => setPageNumber(p => Math.max(1, p - 1))}
                                disabled={pageNumber <= 1}
                                aria-label={t('resume.prevPage')}
                                style={{ width: '36px', height: '36px', borderRadius: '6px', border: '1.5px solid #18181B', backgroundColor: '#FAF8F3', cursor: pageNumber <= 1 ? 'not-allowed' : 'pointer', opacity: pageNumber <= 1 ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '2px 2px 0px #18181B' }}
                            >
                                <FaChevronLeft size={12} />
                            </button>
                            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700 }}>
                                {pageNumber} / {numPages}
                            </span>
                            <button
                                onClick={() => setPageNumber(p => Math.min(numPages, p + 1))}
                                disabled={pageNumber >= numPages}
                                aria-label={t('resume.nextPage')}
                                style={{ width: '36px', height: '36px', borderRadius: '6px', border: '1.5px solid #18181B', backgroundColor: '#FAF8F3', cursor: pageNumber >= numPages ? 'not-allowed' : 'pointer', opacity: pageNumber >= numPages ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '2px 2px 0px #18181B' }}
                            >
                                <FaChevronRight size={12} />
                            </button>
                        </div>
                    )}
                </motion.div>
            )}
        </div>
    );
};

export default ResumeViewer;
