const GITHUB_USERNAME = 'trung2605';
const API_BASE = 'https://api.github.com';
const CACHE_KEY = 'github_stats_cache_v4_curated';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

// Curated flagship public repositories across Lê Trí Trung's GitHub organizations & production systems.
// Excludes personal practice/tutorial/coursework repos so recruiters & clients only see real systems.
const CURATED_FLAGSHIP_REPOS = [
    {
        fullName: 'BienSoDep/biensovip-web',
        fallback: {
            name: 'BienSoDep/biensovip-web',
            description: 'Sàn giao dịch, đấu giá & định giá biển số xe quốc gia (1.1M+ bản ghi VPA, <8ms GIN, VietQR Webhook)',
            htmlUrl: 'https://github.com/BienSoDep/biensovip-web',
            language: 'TypeScript',
            stars: 1,
        },
    },
    {
        fullName: 'BrandHubOrganization/brandhub-docs-portal',
        fallback: {
            name: 'BrandHubOrganization/brandhub',
            description: 'Nền tảng SaaS quản trị thương hiệu & xuất bản đa kênh AI (141 Atomic FRs, 2.500+ Test Cases, 320+ Playwright E2E)',
            htmlUrl: 'https://github.com/BrandHubOrganization',
            language: 'TypeScript',
            stars: 1,
        },
    },
    {
        fullName: 'ThreadLearn/ThreadLearn_AI_Trainning',
        fallback: {
            name: 'ThreadLearn/ThreadLearn_AI',
            description: 'ICTA 2026 Research: Qwen2.5-Coder 1.5B QLoRA + Hybrid RAG (BM25 & AST) sửa lỗi bất đồng bộ JavaScript (73.3%)',
            htmlUrl: 'https://github.com/ThreadLearn/ThreadLearn_AI_Trainning',
            language: 'Python',
            stars: 1,
        },
    },
    {
        fullName: 'The-MC-Hub/MC_Voice_Training_Backend',
        fallback: {
            name: 'The-MC-Hub/MC_Voice_Training',
            description: 'Nền tảng luyện giọng nói AI: 10-Metric Acoustic DSP + Whisper Engine, 116 Atomic FRs (87 MCs tháng đầu)',
            htmlUrl: 'https://github.com/The-MC-Hub',
            language: 'Java',
            stars: 1,
        },
    },
    {
        fullName: 'SynapForge/SynapForge_LandingPage',
        fallback: {
            name: 'SynapForge/SynapForge_Portal',
            description: 'Cổng giải pháp phần mềm & ước tính chi phí mô-đun của SynapForge Solutions (synapforge.id.vn)',
            htmlUrl: 'https://github.com/SynapForge/SynapForge_LandingPage',
            language: 'TypeScript',
            stars: 1,
        },
    },
    {
        fullName: 'SWPGr/be-jobfinder',
        fallback: {
            name: 'SWPGr/be-jobfinder',
            description: 'Backend tuyển dụng thông minh 3 tầng: Spring Boot 3 (31 Controllers), Elasticsearch 8.x, FastAPI BERT & PayOS',
            htmlUrl: 'https://github.com/SWPGr/be-jobfinder',
            language: 'Java',
            stars: 1,
        },
    },
];

function readCache() {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

function writeCache(data) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ data, fetchedAt: Date.now() }));
    } catch {
        // Ignore storage quota / private browsing errors
    }
}

async function fetchLive() {
    const profileRes = await fetch(`${API_BASE}/users/${GITHUB_USERNAME}`);
    if (!profileRes.ok) throw new Error(`GitHub profile fetch failed: ${profileRes.status}`);
    const profileData = await profileRes.json();

    const repoResults = await Promise.allSettled(
        CURATED_FLAGSHIP_REPOS.map(async (entry) => {
            const res = await fetch(`${API_BASE}/repos/${entry.fullName}`);
            if (!res.ok) return entry.fallback;
            const repo = await res.json();
            return {
                name: entry.fallback.name || repo.full_name || repo.name,
                description: repo.description || entry.fallback.description,
                htmlUrl: repo.html_url || entry.fallback.htmlUrl,
                language: repo.language || entry.fallback.language,
                updatedAt: repo.pushed_at || repo.updated_at,
                stars: repo.stargazers_count || 0,
            };
        })
    );

    const curatedRepos = repoResults.map((r, idx) =>
        r.status === 'fulfilled' ? r.value : CURATED_FLAGSHIP_REPOS[idx].fallback
    );

    const sortedByRecent = [...curatedRepos].sort((a, b) => {
        if (!a.updatedAt || !b.updatedAt) return 0;
        return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

    return {
        profile: {
            publicRepos: '14 Orgs · 30+',
            followers: profileData.followers,
            avatarUrl: profileData.avatar_url,
            htmlUrl: profileData.html_url,
        },
        recentRepo: sortedByRecent[0] || curatedRepos[0],
        topRepos: curatedRepos.slice(0, 4),
    };
}

export async function fetchGitHubStats() {
    const cached = readCache();
    const isFresh = cached && (Date.now() - cached.fetchedAt < CACHE_TTL_MS);
    if (isFresh) return cached.data;

    try {
        const data = await fetchLive();
        writeCache(data);
        return data;
    } catch (err) {
        if (cached) return cached.data;
        return {
            profile: {
                publicRepos: '14 Orgs · 30+',
                followers: 12,
                avatarUrl: '',
                htmlUrl: `https://github.com/${GITHUB_USERNAME}`,
            },
            recentRepo: CURATED_FLAGSHIP_REPOS[0].fallback,
            topRepos: CURATED_FLAGSHIP_REPOS.slice(0, 4).map((e) => e.fallback),
        };
    }
}
