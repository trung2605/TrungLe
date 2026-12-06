import { FaQuoteLeft } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { testimonials } from '../../data';
import { ScrollFlyIn, Tilt3DCard } from '../../animations/InteractiveEffects';

const CARD_THEMES = [
    { bg: '#FEF3C7', accent: '#F5C242', tag: 'ENDORSEMENT // 01', fly: 'fan-left' },
    { bg: '#ECFDF5', accent: '#A7E8BD', tag: 'ENDORSEMENT // 02', fly: 'scale-pop' },
    { bg: '#FDF2F8', accent: '#FCE7F3', tag: 'ENDORSEMENT // 03', fly: 'fan-right' },
];

const Testimonials = () => {
    const { t } = useTranslation();

    if (testimonials.length === 0) return null;

    return (
        <section style={{ paddingBottom: '72px' }}>
            <ScrollFlyIn direction="left" distance={56}>
                <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                        <span className="notebook-boxed-label" style={{ marginBottom: '12px', boxShadow: '2px 2px 0px #F5C242' }}>
                            ✎ {t('home.testimonialsLabel')}
                        </span>
                        <h2 style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(24px, 3.4vw, 38px)', fontWeight: 800,
                            lineHeight: 1.15, letterSpacing: '-0.02em',
                            color: 'var(--color-ink)', margin: '8px 0 0 0',
                        }}>{t('home.testimonialsTitle')}</h2>
                    </div>
                    <span className="badge-keycap-3d" style={{ '--keycap-bg': '#FAF8F3' }}>
                        VERIFIED COLLEAGUES & MENTORS
                    </span>
                </div>
            </ScrollFlyIn>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '26px' }}>
                {testimonials.map((item, i) => {
                    const theme = CARD_THEMES[i % CARD_THEMES.length];
                    return (
                        <ScrollFlyIn
                            key={item.id}
                            direction={theme.fly}
                            distance={68}
                            delay={i * 0.1}
                        >
                            <Tilt3DCard maxTilt={5.5}>
                                <figure
                                    className="card-ticket-cutout"
                                    style={{
                                        '--ticket-bg': theme.bg,
                                        '--ticket-accent': theme.accent,
                                        '--ticket-notch-top': '66%',
                                        margin: 0,
                                        padding: '26px 26px 22px',
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                    }}
                                >
                                    {/* Washi tape top accent */}
                                    <span
                                        className="washi-tape"
                                        style={{
                                            top: '-10px',
                                            left: '50%',
                                            transform: `translateX(-50%) rotate(${i % 2 === 0 ? '-2.2deg' : '2.2deg'})`,
                                            backgroundColor: theme.accent,
                                            opacity: 0.9,
                                        }}
                                    />

                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                                            <FaQuoteLeft size={16} style={{ color: '#18181B', opacity: 0.45 }} aria-hidden="true" />
                                            <span
                                                style={{
                                                    fontFamily: 'var(--font-mono)',
                                                    fontSize: '10px',
                                                    fontWeight: 800,
                                                    letterSpacing: '0.08em',
                                                    padding: '2px 8px',
                                                    backgroundColor: '#18181B',
                                                    color: '#FAF8F3',
                                                    borderRadius: '999px',
                                                }}
                                            >
                                                {theme.tag}
                                            </span>
                                        </div>
                                        <blockquote style={{ margin: 0, fontFamily: 'var(--font-hand)', fontSize: '21px', fontWeight: 700, lineHeight: 1.4, color: '#18181B' }}>
                                            "{item.quote}"
                                        </blockquote>
                                    </div>

                                    <div>
                                        <div className="ticket-tear-divider" />
                                        <figcaption style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            {item.avatar && (
                                                <img
                                                    src={item.avatar}
                                                    alt=""
                                                    style={{
                                                        width: '40px',
                                                        height: '40px',
                                                        borderRadius: '9999px',
                                                        objectFit: 'cover',
                                                        border: '2px solid #18181B',
                                                        boxShadow: '2px 2px 0px #18181B',
                                                    }}
                                                />
                                            )}
                                            <div>
                                                <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#18181B' }}>{item.name}</div>
                                                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#3F3F46', fontWeight: 700 }}>
                                                    {item.role}{item.company ? ` · ${item.company}` : ''}
                                                </div>
                                            </div>
                                        </figcaption>
                                    </div>
                                </figure>
                            </Tilt3DCard>
                        </ScrollFlyIn>
                    );
                })}
            </div>
        </section>
    );
};

export default Testimonials;
