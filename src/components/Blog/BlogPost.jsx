import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaClock, FaCalendarAlt, FaRocket, FaLaptopCode, FaArrowRight } from 'react-icons/fa';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useTranslation } from 'react-i18next';
import { useTranslatedData } from '../../hooks/useTranslatedData';
import NewAvatar from '../../assets/information/image.png';
import './BlogPost.scss';

const BlogPost = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isEn = i18n.language === 'en';
    const { posts, projects = [] } = useTranslatedData();
    const post = posts.find(p => p.slug === slug);

    // Dynamic SEO & TechArticle JSON-LD for Blog Post (Always called unconditionally at top of component)
    useEffect(() => {
        if (post) {
            const postTitle = isEn ? (post.titleEn || post.titleVi) : (post.titleVi || post.titleEn);
            const pageTitle = `${postTitle} | Lê Trí Trung Engineering Blog`;
            document.title = pageTitle;

            const postExcerpt = isEn ? (post.excerptEn || post.excerptVi) : (post.excerptVi || post.excerptEn);
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) metaDesc.setAttribute('content', postExcerpt);

            const canonicalUrl = `https://www.letritrung.id.vn/blog/${post.slug}`;
            const ogTitle = document.querySelector('meta[property="og:title"]');
            if (ogTitle) ogTitle.setAttribute('content', pageTitle);
            const ogDesc = document.querySelector('meta[property="og:description"]');
            if (ogDesc) ogDesc.setAttribute('content', postExcerpt);
            const ogUrl = document.querySelector('meta[property="og:url"]');
            if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
            const twTitle = document.querySelector('meta[name="twitter:title"]');
            if (twTitle) twTitle.setAttribute('content', pageTitle);
            const twDesc = document.querySelector('meta[name="twitter:description"]');
            if (twDesc) twDesc.setAttribute('content', postExcerpt);
            const twUrl = document.querySelector('meta[name="twitter:url"]');
            if (twUrl) twUrl.setAttribute('content', canonicalUrl);
            const articleSchema = {
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            {
                                "@type": "ListItem",
                                "position": 1,
                                "name": isEn ? "Le Tri Trung — Home" : "Lê Trí Trung — Trang Chủ",
                                "item": "https://www.letritrung.id.vn/"
                            },
                            {
                                "@type": "ListItem",
                                "position": 2,
                                "name": isEn ? "Blog by Le Tri Trung" : "Blog Kỹ Thuật Lê Trí Trung",
                                "item": "https://www.letritrung.id.vn/blog"
                            },
                            {
                                "@type": "ListItem",
                                "position": 3,
                                "name": postTitle,
                                "item": canonicalUrl
                            }
                        ]
                    },
                    {
                        "@type": "TechArticle",
                        "@id": `${canonicalUrl}#article`,
                        "headline": postTitle,
                        "description": postExcerpt,
                        "image": "https://www.letritrung.id.vn/og-image.png",
                        "datePublished": post.date || "2026-11-06",
                        "dateModified": post.dateModified || "2026-12-22",
                        "inLanguage": isEn ? "en-US" : "vi-VN",
                        "url": canonicalUrl,
                        "mainEntityOfPage": canonicalUrl,
                        "keywords": ["Lê Trí Trung", "Le Tri Trung", ...(post.tags || [])].join(", "),
                        "author": {
                            "@type": "Person",
                            "@id": "https://www.letritrung.id.vn/#person",
                            "name": "Lê Trí Trung",
                            "alternateName": "Le Tri Trung",
                            "jobTitle": "IT Business Analyst & Product Team Lead",
                            "url": "https://www.letritrung.id.vn/"
                        },
                        "publisher": {
                            "@type": "Organization",
                            "@id": "https://www.letritrung.id.vn/#organization",
                            "name": "SynapForge Solutions",
                            "url": "https://www.synapforge.id.vn",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://www.letritrung.id.vn/synapforge-logo.png"
                            }
                        }
                    }
                ]
            };

            let script = document.getElementById('blog-article-jsonld');
            if (!script) {
                script = document.createElement('script');
                script.id = 'blog-article-jsonld';
                script.type = 'application/ld+json';
                document.head.appendChild(script);
            }
            script.text = JSON.stringify(articleSchema);

            return () => {
                const existing = document.getElementById('blog-article-jsonld');
                if (existing) existing.remove();
            };
        }
    }, [post, isEn]);

    if (!post) {
        return (
            <div style={{ paddingTop: '64px', paddingBottom: '96px', textAlign: 'center' }}>
                <p style={{ fontSize: '18px', color: 'var(--color-ink-soft)', marginBottom: '24px' }}>{t('blog.notFound')}</p>
                <button
                    onClick={() => navigate('/blog')}
                    style={{ padding: '10px 24px', borderRadius: '50px', border: '1.5px solid var(--color-ink)', background: 'var(--color-ink)', color: 'var(--color-canvas)', cursor: 'pointer', fontSize: '15px' }}
                >
                    {t('blog.backToBlog')}
                </button>
            </div>
        );
    }

    const relatedProject = projects.find(proj => {
        const slugLower = (post?.slug || '').toLowerCase();
        const titleLower = (proj.title || '').toLowerCase();
        if (slugLower.includes('wiegers') && titleLower.includes('brandhub')) return true;
        if (slugLower.includes('brandhub') && titleLower.includes('brandhub')) return true;
        if (slugLower.includes('biensovip') && titleLower.includes('biensovip')) return true;
        if (slugLower.includes('threadlearn') && titleLower.includes('threadlearn')) return true;
        if (slugLower.includes('mc-hub') && titleLower.includes('mc hub')) return true;
        if (slugLower.includes('mchub') && titleLower.includes('mc hub')) return true;
        if (slugLower.includes('job-finder') && titleLower.includes('job finder')) return true;
        if (slugLower.includes('jobfinder') && titleLower.includes('job finder')) return true;
        return false;
    });

    return (
        <div style={{ paddingTop: '40px', paddingBottom: '96px' }}>
            <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                style={{ marginBottom: '32px' }}
            >
                <Link
                    to="/blog"
                    style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '7px 16px', borderRadius: '5px',
                        border: '1.5px solid #18181B', fontSize: '12px',
                        fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase',
                        color: '#18181B', backgroundColor: '#F5C242',
                        boxShadow: '2px 2px 0px #18181B',
                        textDecoration: 'none',
                    }}
                >
                    <FaArrowLeft size={11} /> {t('blog.backToBlog')}
                </Link>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{ width: '100%', maxWidth: '1180px', margin: '0 auto', backgroundColor: 'var(--color-surface)', border: '1.5px solid var(--color-border-strong)', borderRadius: '24px', boxShadow: '4px 4px 0px #18181B', padding: 'clamp(24px, 3.8vw, 48px)' }}
            >
                <h1 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(26px, 4vw, 36px)',
                    fontWeight: 700,
                    lineHeight: '1.25',
                    color: 'var(--color-ink)',
                    marginBottom: '20px',
                    letterSpacing: '-0.02em',
                }}>
                    {post.title}
                </h1>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '36px', paddingBottom: '24px', borderBottom: '1.5px dashed var(--color-rule-line)' }}>
                    {post.tags.map(tag => (
                        <span key={tag} style={{
                            padding: '3px 10px', borderRadius: '4px',
                            fontSize: '11px', fontFamily: 'var(--font-mono)', fontWeight: 700,
                            letterSpacing: '0.4px', textTransform: 'uppercase',
                            color: '#18181B',
                            backgroundColor: '#F7E49A', border: '1.5px solid #18181B',
                        }}>{tag}</span>
                    ))}
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontFamily: 'var(--font-mono)', color: 'var(--color-ink-soft)', marginLeft: 'auto' }}>
                        <FaCalendarAlt size={11} /> {post.date}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontFamily: 'var(--font-mono)', color: 'var(--color-ink-soft)' }}>
                        <FaClock size={11} /> {post.readTime}
                    </span>
                </div>

                <div className="blog-post-body" style={{ fontSize: '17px', fontWeight: '330', lineHeight: '1.8', color: 'var(--color-ink)' }}>
                    <Markdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                            a: ({ href, children, ...props }) => {
                                const isInternal = href && (href.startsWith('/') || href.startsWith('#'));
                                if (isInternal) {
                                    return (
                                        <Link to={href} style={{ color: '#6d3fc9', fontWeight: '500', textDecoration: 'underline', textUnderlineOffset: '3px' }} {...props}>
                                            {children}
                                        </Link>
                                    );
                                }
                                return (
                                    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: '#6d3fc9', fontWeight: '500', textDecoration: 'underline', textUnderlineOffset: '3px' }} {...props}>
                                        {children}
                                    </a>
                                );
                            }
                        }}
                    >
                        {post.content}
                    </Markdown>
                </div>

                {/* Related Project Showcase Card */}
                {relatedProject && (
                    <div style={{
                        marginTop: '56px',
                        padding: '24px 28px',
                        backgroundColor: '#f8fafc',
                        borderRadius: '20px',
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '16px',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0284c7' }}>
                                <FaLaptopCode size={22} />
                            </div>
                            <div>
                                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.4px', color: '#64748b' }}>
                                    {isEn ? "Related Project" : "Dự án liên quan"}
                                </span>
                                <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#0f172a', margin: '2px 0 0 0' }}>
                                    {relatedProject.title}
                                </h4>
                            </div>
                        </div>

                        <Link
                            to={`/projects/${relatedProject.id}`}
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                padding: '10px 20px', borderRadius: '50px',
                                backgroundColor: '#0f172a', color: '#ffffff',
                                fontSize: '13.5px', fontWeight: 500, textDecoration: 'none',
                                transition: 'opacity 0.15s ease',
                            }}
                            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                        >
                            <span>{isEn ? "View Project Detail" : "Xem Chi Tiết Dự Án"}</span>
                            <FaArrowRight size={11} />
                        </Link>
                    </div>
                )}

                {/* Author Info Box */}
                <div style={{
                    marginTop: '40px',
                    padding: '28px 32px',
                    backgroundColor: '#faf5ff',
                    borderRadius: '24px',
                    border: '1px solid #f3e8ff',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <img
                            src={NewAvatar}
                            alt="Lê Trí Trung - IT Business Analyst"
                            style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #c5b0f4' }}
                        />
                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#0f172a', margin: '0 0 4px 0' }}>
                                Lê Trí Trung
                            </h3>
                            <p style={{ fontSize: '13.5px', color: '#6b21a8', fontWeight: 500, margin: 0 }}>
                                IT Business Analyst & Product Team Lead — SynapForge Solutions
                            </p>
                        </div>
                    </div>
                    <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: '1.6', margin: 0 }}>
                        {isEn
                            ? "IT Business Analyst & Product Team Lead at SynapForge Solutions. Authored 374 Atomic FRs (SRS), 460+ Visual Paradigm BPMN/UML/ERD models, 97-table PostgreSQL schemas, and 8,872 Unit & UAT test cases. Winner of SIT Singapore CV Hackathon 2026 & ICTA 2026 Co-Author."
                            : "IT Business Analyst & Trưởng nhóm Sản phẩm tại SynapForge Solutions. Chuẩn hóa 374 Atomic FRs (SRS), 460+ sơ đồ Visual Paradigm BPMN/UML/ERD, thiết kế đến 97 bảng PostgreSQL và nghiệm thu 8.872 ca kiểm thử UAT. Quán quân Hackathon tại SIT Singapore 2026 & Đồng tác giả ICTA 2026."}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '8px' }}>
                        <Link
                            to="/about"
                            style={{
                                fontSize: '13px', fontWeight: 600, color: '#6d3fc9', textDecoration: 'none',
                                display: 'inline-flex', alignItems: 'center', gap: '5px',
                            }}
                        >
                            <span>{isEn ? "About the Author →" : "Hành trình & Giới thiệu →"}</span>
                        </Link>
                        <span style={{ color: '#cbd5e1' }}>•</span>
                        <Link
                            to="/dich-vu"
                            style={{
                                fontSize: '13px', fontWeight: 600, color: '#6d3fc9', textDecoration: 'none',
                                display: 'inline-flex', alignItems: 'center', gap: '5px',
                            }}
                        >
                            <span>{isEn ? "Engineering Services →" : "Dịch vụ làm web & SaaS →"}</span>
                        </Link>
                        <span style={{ color: '#cbd5e1' }}>•</span>
                        <Link
                            to="/contact"
                            style={{
                                fontSize: '13px', fontWeight: 600, color: '#6d3fc9', textDecoration: 'none',
                                display: 'inline-flex', alignItems: 'center', gap: '5px',
                            }}
                        >
                            <span>{isEn ? "Direct Contact →" : "Liên hệ tư vấn →"}</span>
                        </Link>
                    </div>
                </div>

                {/* Services Cross-linking CTA */}
                <div style={{
                    marginTop: '32px',
                    padding: '32px',
                    borderRadius: '24px',
                    backgroundColor: '#111827',
                    color: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '4px 12px', borderRadius: '50px', backgroundColor: 'rgba(255,255,255,0.1)', fontSize: '11px', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.4px', textTransform: 'uppercase', color: '#dceeb1' }}>
                        <FaRocket size={11} /> {isEn ? "Production Engineering" : "Triển khai thực tế"}
                    </div>
                    <h3 style={{ fontSize: '20px', fontWeight: 600, margin: 0, lineHeight: '1.3' }}>
                        {isEn
                            ? "Need this architectural level for your business website or app?"
                            : "Bạn muốn áp dụng chuẩn kiến trúc này cho website hoặc hệ thống của mình?"}
                    </h3>
                    <p style={{ fontSize: '14.5px', color: '#9ca3af', margin: 0, lineHeight: '1.6' }}>
                        {isEn
                            ? "From high-performance database design to automated VietQR payment funnels and AI assistants, our 5-engineer team delivers end-to-end with guaranteed milestones."
                            : "Từ tối ưu cơ sở dữ liệu tốc độ cao đến tích hợp cổng VietQR tự động và trợ lý AI, đội ngũ 5 kỹ sư Đà Nẵng cam kết bàn giao chuẩn tiến độ và tính giá theo Manday minh bạch."}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '4px' }}>
                        <Link
                            to="/dich-vu"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                padding: '10px 20px', borderRadius: '50px',
                                backgroundColor: '#6d3fc9', color: '#ffffff',
                                fontSize: '13.5px', fontWeight: 600, textDecoration: 'none',
                            }}
                        >
                            <span>{isEn ? "Explore Services & Pricing" : "Xem Bảng Giá & Dịch Vụ"}</span>
                            <FaArrowRight size={11} />
                        </Link>
                        <Link
                            to="/contact"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                padding: '10px 20px', borderRadius: '50px',
                                backgroundColor: 'rgba(255,255,255,0.1)', color: '#ffffff',
                                fontSize: '13.5px', fontWeight: 500, textDecoration: 'none',
                                border: '1px solid rgba(255,255,255,0.2)',
                            }}
                        >
                            <span>{isEn ? "Contact Le Tri Trung" : "Liên Hệ Lê Trí Trung"}</span>
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default BlogPost;
