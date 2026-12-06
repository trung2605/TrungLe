import { useState, useEffect } from 'react';
import { FaGithub, FaCodeBranch, FaUsers, FaStar, FaExternalLinkAlt } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { fetchGitHubStats } from '../../services/githubService';
import { ScrollFlyIn, Tilt3DCard } from '../../animations/InteractiveEffects';

const GITHUB_USERNAME = 'trung2605';
const REPO_ACCENTS = ['#F5C242', '#A7E8BD', '#FCE7F3', '#DBEAFE'];

const GitHubStats = () => {
    const { t } = useTranslation();
    const [profile, setProfile] = useState(null);
    const [recentRepo, setRecentRepo] = useState(null);
    const [topRepos, setTopRepos] = useState([]);
    const [failed, setFailed] = useState(false);
    const [heatmapFailed, setHeatmapFailed] = useState(false);

    useEffect(() => {
        let cancelled = false;
        fetchGitHubStats()
            .then(({ profile: profileData, recentRepo: repoData, topRepos: topData }) => {
                if (cancelled) return;
                setProfile(profileData);
                setRecentRepo(repoData);
                setTopRepos(topData || []);
            })
            .catch(() => {
                if (!cancelled) setFailed(true);
            });
        return () => { cancelled = true; };
    }, []);

    if (failed || !profile) return null;

    return (
        <ScrollFlyIn direction="flip-up" distance={64}>
            <div
                className="card-cartridge-module"
                style={{
                    '--module-bg': 'var(--color-surface, #FAF8F3)',
                    '--module-accent': '#A7E8BD',
                    '--module-tab-ink': '#18181B',
                    padding: '32px 32px 28px',
                    marginBottom: '68px',
                }}
            >
                {/* Stepped Die-Cut Top Tab */}
                <div className="cartridge-diecut-tab">
                    <span
                        style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '999px',
                            backgroundColor: '#18A96B',
                            border: '1.5px solid #18181B',
                        }}
                    />
                    TELEMETRY // GITHUB LIVE FEED
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '22px' }}>
                    <span className="notebook-boxed-label" style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', boxShadow: '2px 2px 0px #18181B' }}>
                        <FaGithub size={14} /> {t('home.githubLabel')}
                    </span>
                    <span className="badge-keycap-3d" style={{ '--keycap-bg': '#F5C242', transform: 'rotate(1.2deg)' }}>
                        @{GITHUB_USERNAME} · VERIFIED GIT
                    </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'stretch', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap' }}>
                        <ScrollFlyIn direction="left" distance={48} delay={0.05}>
                            <div
                                className="card-ticket-cutout"
                                style={{
                                    '--ticket-bg': 'var(--color-card-bg)',
                                    '--ticket-accent': '#DBEAFE',
                                    '--ticket-notch-top': '50%',
                                    padding: '14px 24px',
                                    minWidth: '155px',
                                }}
                            >
                                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 'clamp(26px, 3vw, 34px)', fontWeight: 700, color: 'var(--color-ink)', display: 'flex', alignItems: 'center', gap: '8px', lineHeight: 1 }}>
                                    <FaCodeBranch size={16} style={{ color: '#2563EB' }} aria-hidden="true" /> {profile.publicRepos}
                                </div>
                                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-ink-soft)', marginTop: '6px', fontWeight: 700 }}>{t('home.githubRepos')}</div>
                            </div>
                        </ScrollFlyIn>

                        <ScrollFlyIn direction="left" distance={48} delay={0.12}>
                            <div
                                className="card-ticket-cutout"
                                style={{
                                    '--ticket-bg': 'var(--color-card-bg)',
                                    '--ticket-accent': '#A7E8BD',
                                    '--ticket-notch-top': '50%',
                                    padding: '14px 24px',
                                    minWidth: '155px',
                                }}
                            >
                                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 'clamp(26px, 3vw, 34px)', fontWeight: 700, color: 'var(--color-ink)', display: 'flex', alignItems: 'center', gap: '8px', lineHeight: 1 }}>
                                    <FaUsers size={16} style={{ color: '#18A96B' }} aria-hidden="true" /> {profile.followers}
                                </div>
                                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-ink-soft)', marginTop: '6px', fontWeight: 700 }}>{t('home.githubFollowers')}</div>
                            </div>
                        </ScrollFlyIn>
                    </div>

                    {recentRepo && (
                        <ScrollFlyIn direction="right" distance={54} delay={0.16}>
                            <a
                                href={recentRepo.htmlUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block-raised-3d"
                                data-cursor="GITHUB ↗"
                                style={{
                                    '--block-bg': '#F5C242',
                                    '--block-accent': '#18181B',
                                    '--block-radius': '16px',
                                    display: 'flex', alignItems: 'center', gap: '14px',
                                    padding: '14px 22px',
                                    textDecoration: 'none', color: '#18181B',
                                    maxWidth: '360px',
                                    height: '100%',
                                }}
                            >
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', fontWeight: 800, textTransform: 'uppercase', opacity: 0.82, marginBottom: '3px' }}>
                                        ★ {t('home.githubRecent')}
                                    </div>
                                    <div style={{ fontSize: '14.5px', fontWeight: 800, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {recentRepo.name}
                                    </div>
                                </div>
                                <FaExternalLinkAlt size={12} style={{ flexShrink: 0 }} aria-hidden="true" />
                            </a>
                        </ScrollFlyIn>
                    )}
                </div>

                {topRepos.length > 0 && (
                    <div style={{ marginTop: '26px', paddingTop: '22px', borderTop: '2px dashed var(--color-hairline)' }}>
                        <p style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-ink-soft)', marginBottom: '14px', letterSpacing: '0.06em' }}>
                            ◆ {t('home.githubTopRepos')}
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '16px' }}>
                            {topRepos.map((repo, idx) => (
                                <ScrollFlyIn
                                    key={repo.name}
                                    direction={idx % 2 === 0 ? 'left' : 'right'}
                                    distance={45}
                                    delay={idx * 0.07}
                                >
                                    <Tilt3DCard maxTilt={5}>
                                        <a
                                            href={repo.htmlUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="card-corner-cutout"
                                            data-cursor="REPO ↗"
                                            style={{
                                                '--cutout-bg': 'var(--color-card-bg)',
                                                '--cutout-accent': REPO_ACCENTS[idx % REPO_ACCENTS.length],
                                                display: 'block',
                                                padding: '16px 18px',
                                                textDecoration: 'none',
                                                color: 'var(--color-ink)',
                                            }}
                                        >
                                            <div className="corner-cutout-notch" style={{ width: '40px', height: '40px', fontSize: '0.64rem' }}>
                                                0{idx + 1}
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px', paddingRight: '34px' }}>
                                                <span style={{ fontSize: '13.5px', fontWeight: 800, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                    {repo.name}
                                                </span>
                                                {repo.stars > 0 && (
                                                    <span style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: '#EA580C', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '3px', flexShrink: 0 }}>
                                                        <FaStar size={10} aria-hidden="true" /> {repo.stars}
                                                    </span>
                                                )}
                                            </div>
                                            {repo.description && (
                                                <p style={{ fontSize: '12.5px', color: 'var(--color-ink-soft)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: 1.45 }}>
                                                    {repo.description}
                                                </p>
                                            )}
                                            {repo.language && (
                                                <span style={{ fontSize: '10.5px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#18A96B', marginTop: '8px', display: 'block' }}>
                                                    ● {repo.language}
                                                </span>
                                            )}
                                        </a>
                                    </Tilt3DCard>
                                </ScrollFlyIn>
                            ))}
                        </div>
                    </div>
                )}

                {!heatmapFailed && (
                    <div className="hidden md:block" style={{ marginTop: '24px', paddingTop: '20px', borderTop: '2px dashed var(--color-hairline)', overflowX: 'auto' }}>
                        <img
                            src={`https://ghchart.rshah.org/18A96B/${GITHUB_USERNAME}`}
                            alt={t('home.githubHeatmapAlt')}
                            loading="lazy"
                            onError={() => setHeatmapFailed(true)}
                            style={{ width: '100%', minWidth: '720px', display: 'block' }}
                        />
                    </div>
                )}
            </div>
        </ScrollFlyIn>
    );
};

export default GitHubStats;
